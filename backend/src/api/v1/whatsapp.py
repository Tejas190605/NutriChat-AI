import hashlib
import hmac
import json
from collections.abc import Awaitable
from typing import Any, cast

import structlog
from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy.ext.asyncio import AsyncSession

from src.api.v1.deps import require_admin
from src.config.settings import settings
from src.db.session import get_async_session
from src.models.user import User
from src.services.redis_client import get_redis_client
from src.services.whatsapp.router import WhatsAppRouter

logger = structlog.get_logger()
redis_client = get_redis_client()
router = APIRouter()


def _mask_phone(phone: str | None) -> str:
    if not phone:
        return "***"
    digits = "".join(ch for ch in str(phone) if ch.isdigit())
    if len(digits) <= 4:
        return "****"
    return f"***{digits[-4:]}"


def _redact_webhook_payload(raw_json: str) -> str:
    try:
        parsed = json.loads(raw_json)
        if isinstance(parsed, dict):
            return json.dumps(
                {
                    "object": parsed.get("object"),
                    "entries": len(parsed.get("entry", [])),
                }
            )
    except Exception:
        pass
    return "[redacted]"


@router.get(
    "/webhook",
    response_class=Response,
    summary="Meta Webhook Verification GET challenge responder",
)
async def verify_webhook(
    request: Request,
) -> Response:
    """Verifies verify token parameter matching configurations, responding with the challenge text.

    Args:
        request: FastAPI HTTP request instance.

    Returns:
        HTTP Response containing challenge text string.
    """
    params = dict(request.query_params)
    mode = params.get("hub.mode")
    token = params.get("hub.verify_token")
    challenge = params.get("hub.challenge", "")

    if mode == "subscribe" and token == settings.FACEBOOK_VERIFY_TOKEN:
        logger.info(
            "WhatsApp GET webhook verification challenge token matches configurations successfully"
        )
        return Response(content=challenge, media_type="text/plain")

    logger.warning("WhatsApp GET webhook verification challenge mismatch")
    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail="Verification token mismatch",
    )


@router.post(
    "/webhook",
    status_code=status.HTTP_200_OK,
    summary="Receives incoming WhatsApp message payload event updates",
)
async def receive_webhook(
    request: Request,
    db: AsyncSession = Depends(get_async_session),
) -> dict[str, str]:
    """Inspects X-Hub-Signature-256 header parameters and runs signature check, forwarding payload to dispatchers.

    Args:
        request: FastAPI HTTP request instance.
        db: Async database session.

    Returns:
        A dict confirmation response.
    """
    # 1. Signature Verification Check
    signature_header = request.headers.get("X-Hub-Signature-256", "")
    if not signature_header or not signature_header.startswith("sha256="):
        logger.warning("Missing or malformed X-Hub-Signature-256 header")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Signature validation required",
        )

    expected_signature = signature_header.split("sha256=")[1]
    raw_body = await request.body()

    # Calculate HMAC SHA-256 digest
    mac = hmac.new(
        key=settings.FACEBOOK_APP_SECRET.encode("utf-8"),
        msg=raw_body,
        digestmod=hashlib.sha256,
    )
    actual_signature = mac.hexdigest()

    if not hmac.compare_digest(expected_signature, actual_signature):
        logger.error("WhatsApp webhook incoming POST signature verification mismatch")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Signature verification mismatch",
        )

    # 2. Parse JSON body payload and route tasks
    try:
        body = await request.json()
    except Exception as e:
        logger.error("Failed to parse incoming webhook body JSON data", error=str(e))
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Malformed JSON body",
        ) from e

    # Log redacted payload metadata safely when Redis is available
    try:
        redacted_entry = _redact_webhook_payload(raw_body.decode("utf-8", errors="ignore"))
        await cast(Awaitable[Any], redis_client.lpush("whatsapp_webhook_logs", redacted_entry))
        await cast(Awaitable[Any], redis_client.ltrim("whatsapp_webhook_logs", 0, 99))
    except Exception as redis_err:
        logger.warning("Redis unavailable while recording webhook telemetry", error=str(redis_err))

    whatsapp_router = WhatsAppRouter(db)
    try:
        await whatsapp_router.route_payload(body)
    except Exception as e:
        logger.error("Error processing WhatsApp webhook payload event", error=str(e))

    return {"status": "success"}


@router.get(
    "/admin/health",
    status_code=status.HTTP_200_OK,
    summary="Fetch diagnostic log status of the Meta webhook channels",
)
async def webhook_health(
    _admin: User = Depends(require_admin),
) -> dict[str, Any]:
    """Inspects recent redacted webhook metadata entries (Admin only)."""
    try:
        logs_raw = await cast(Awaitable[list[Any]], redis_client.lrange("whatsapp_webhook_logs", 0, 9))
        logs = [_redact_webhook_payload(str(log)) for log in logs_raw if log]
        return {
            "status": "healthy",
            "recent_payloads_received": len(logs),
            "payloads": logs,
        }
    except Exception as redis_err:
        return {
            "status": "degraded",
            "recent_payloads_received": 0,
            "payloads": [],
            "detail": f"Redis telemetry unavailable: {type(redis_err).__name__}",
        }


@router.get(
    "/admin/sessions",
    status_code=status.HTTP_200_OK,
    summary="List active onboarding sessions stored in Redis",
)
async def active_sessions(
    _admin: User = Depends(require_admin),
) -> dict[str, Any]:
    """Scans Redis for active onboarding session metadata with phone masking (Admin only)."""
    sessions_list: list[dict[str, Any]] = []
    try:
        keys: list[Any] = []
        cursor: int = 0
        while True:
            cursor, match_keys = await cast(
                Awaitable[tuple[int, list[Any]]],
                redis_client.scan(cursor=cursor, match="whatsapp_session:*"),
            )
            keys.extend(match_keys)
            if cursor == 0:
                break

        for key in keys:
            val = await cast(Awaitable[Any], redis_client.get(key))
            if val:
                try:
                    parsed = json.loads(val)
                    sessions_list.append(
                        {
                            "state": parsed.get("state", "UNKNOWN"),
                            "phone_masked": _mask_phone(parsed.get("phone")),
                        }
                    )
                except Exception:
                    sessions_list.append({"state": "OPAQUE", "phone_masked": "***"})
    except Exception as redis_err:
        return {
            "active_sessions_count": 0,
            "sessions": [],
            "detail": f"Redis telemetry unavailable: {type(redis_err).__name__}",
        }

    return {
        "active_sessions_count": len(sessions_list),
        "sessions": sessions_list,
    }
