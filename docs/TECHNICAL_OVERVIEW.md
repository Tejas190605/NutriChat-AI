# NutriChat AI — Technical Overview

## Architecture

NutriChat AI is a prototype nutrition tracking & WhatsApp webhook ingestion platform built with a **FastAPI** async backend (`backend/src/`), **Next.js 15 / React 19** frontend (`frontend/`), **PostgreSQL + Alembic** persistence, and **Redis** state/deduplication.

```mermaid
flowchart LR
    WebUI["Next.js 15 Dashboard<br/>(frontend/app & services)"] -->|"Bearer JWT + REST JSON"| API["FastAPI /api/v1<br/>auth, meals, nutrition, ai, vision, whatsapp, analytics"]
    Meta["Meta WhatsApp Cloud Webhook<br/>GET verify + POST X-Hub-Signature-256"] -->|"HMAC SHA-256 + Redis NX wamid lock"| Router["WhatsAppRouter & StateMachine<br/>(backend/src/services/whatsapp/)"]
    API --> Guard["JWT + IDOR Ownership + Admin RBAC<br/>(deps.py, meal_analyzer.py)"]
    API --> Nutrition["MealAnalyzer + GeminiProvider<br/>(SSRF URL guard + Mock fallback)"]
    Router --> Nutrition
    API --> DB[("PostgreSQL (asyncpg + Alembic)<br/>users, meals, meal_items, food_images, ai_conversations")]
    Router --> Redis[("Redis<br/>session state, msg locks, redacted telemetry")]
```

## Key Implementation & Honest Boundaries

- **Meta WhatsApp Cloud API Status**:
  - **Implemented & Tested:** Webhook verification challenge (`GET /api/v1/whatsapp/webhook`), `X-Hub-Signature-256` HMAC validation (`POST /api/v1/whatsapp/webhook`), Redis `wamid` deduplication locks (`whatsapp_msg_lock:{msg_id}`), multi-step onboarding state machine (`ConversationStateMachine`), and redacted admin diagnostics (`GET /api/v1/whatsapp/admin/health` & `/admin/sessions` gated behind `require_admin`).
  - **Requires External Setup (Not Active in Local Dev):** Real outbound WhatsApp delivery requires registered Meta Business Account / approved WhatsApp Business phone number and non-sandbox recipient permissions; local dev runs `WhatsAppClient(is_mock=True)` when `WHATSAPP_ACCESS_TOKEN` is unset.
- **Vision / OCR & Gemini Nutrition Estimation**:
  - `VisionOCRPipeline` defaults to `MockVisionProvider` and `MockOCRProvider` unless wired to live inference; `GeminiNutritionEngine` falls back cleanly to mock estimation when `GEMINI_API_KEY` is not configured.
  - External `image_url` inputs fetched by `GeminiProvider.analyze_image` pass strict HTTP/HTTPS + private/loopback/link-local IP SSRF filtering (`GeminiProvider.validate_image_url`).
- **Background Tasks (`celery_app.py`)**:
  - `DummyCeleryApp` runs tasks synchronously inside the async request lifecycle for single-container Free Tier / local deployment without requiring an external Celery worker.
