# NutriChat AI — WhatsApp Integration & Simulator

## 1. Backend Webhook Architecture
Implemented in `backend/src/api/v1/whatsapp.py` and `backend/src/services/whatsapp/`:
- **Webhook Verification (`GET /api/v1/whatsapp/webhook`)**: Validates `hub.mode=subscribe` and `hub.verify_token` against `FACEBOOK_VERIFY_TOKEN`.
- **HMAC Signature Validation (`POST /api/v1/whatsapp/webhook`)**: Verifies `X-Hub-Signature-256` (`sha256=...`) with constant-time `hmac.compare_digest` using `FACEBOOK_APP_SECRET`.
- **Redis Deduplication & Redaction**: Stores redacted payload metadata and masks phone numbers (`***1234`) in admin telemetry endpoints (`require_admin` RBAC protected).

## 2. Public Interactive Simulator (`/whatsapp`)
Because outbound Meta WhatsApp Cloud API delivery requires registered WhatsApp Business credentials and verified recipient numbers, NutriChat V2 includes a transparent browser-based simulator (`WhatsAppSimulator.tsx`) demonstrating the 7-step flow:
1. Send sample meal photo (`Indian Home Thali` or `Masala Dosa`)
2. Answer clarification prompt (ghee/oil assumption)
3. Inspect estimated dish breakdown
4. Adjust overall portion multiplier (`0.75x`–`1.5x`)
5. Review recalculated macros
6. Confirm meal log
7. Inspect updated daily running summary

Explicit banner displayed: `"Interactive WhatsApp Workflow Demo — no live messages are sent."`
