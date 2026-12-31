from typing import Any

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.ext.asyncio import AsyncSession

from src.api.v1.deps import get_current_user
from src.config.settings import settings
from src.db.session import get_async_session
from src.models.user import User
from src.services.redis_client import get_redis_client
from src.services.vision.pipeline import ImageUploadPipeline
from src.services.vision.tasks import process_food_image

router = APIRouter()


@router.post(
    "/upload",
    status_code=status.HTTP_201_CREATED,
    summary="Upload a food photo image and process vision/OCR analytics synchronously",
)
async def upload_food_image(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_async_session),
) -> Any:
    """Accepts multipart image files, validates formats, resizes, uploads, and executes vision & OCR analysis directly.

    Args:
        file: The uploaded image file.
        current_user: Currently authenticated user.
        db: SQLAlchemy async session instance.

    Returns:
        A dict containing status details and image analysis results.
    """
    if not file.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Filename is missing or empty",
        )

    try:
        # Per-user hourly upload rate limit to prevent Gemini/storage abuse
        try:
            redis_client = get_redis_client()
            rate_key = f"ratelimit:vision:{current_user.id}"
            count = await redis_client.incr(rate_key)
            if count == 1:
                await redis_client.expire(rate_key, 3600)
            if count > settings.VISION_UPLOADS_PER_HOUR:
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail=f"Upload limit reached ({settings.VISION_UPLOADS_PER_HOUR}/hour). Please try again shortly.",
                )
        except HTTPException:
            raise
        except Exception:
            pass

        content = await file.read()
        max_bytes = settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024
        if len(content) > max_bytes:
            raise HTTPException(
                status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                detail=f"Image exceeds maximum allowed size of {settings.MAX_UPLOAD_SIZE_MB} MB.",
            )
        pipeline = ImageUploadPipeline(db)

        # 1. Run upload pipeline (preprocessing, upload, database log creation)
        food_image = await pipeline.upload_and_log(
            user_id=current_user.id,
            file_bytes=content,
            _original_filename=file.filename,
        )

        # 2. Process vision and OCR synchronously within request cycle
        analysis_res = await process_food_image(db, food_image.id)

        return {
            "status": "success",
            "message": "Image uploaded and analyzed successfully.",
            "image_id": str(food_image.id),
            "image_url": food_image.image_url,
            "image_status": "completed",
            "predictions": analysis_res.get("predictions", []),
        }

    except HTTPException:
        raise
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        ) from e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Image upload pipeline execution error: {str(e)}",
        ) from e
