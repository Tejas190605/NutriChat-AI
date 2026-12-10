# NutriChat AI — Deployment Guide

## 1. Frontend (Vercel)
- **Project**: `tejas-projects-cd7ea585/nutrichat-ai`
- **Production URL**: `https://nutrichat-ai.vercel.app`
- **Root / Build Configuration** (`vercel.json`):
  - Build command: `cd frontend && npm run build`
  - Output directory: `frontend/.next`
  - Framework: `nextjs`
  - Security headers: HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- **Environment Variable Names**:
  - `NEXT_PUBLIC_API_URL` (set in Vercel Production environment)

## 2. Backend (Render Blueprint — `render.yaml`)
- **Services**:
  - `nutrichat-backend` (FastAPI + Uvicorn + Alembic migrations)
  - `nutrichat-redis` (Valkey/Redis cache & WhatsApp deduplication)
  - `nutrichat-db` (PostgreSQL 16)
- **Environment Variable Names** (never committed):
  - `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `DATABASE_URL`
  - `REDIS_URL`, `JWT_SECRET`, `GEMINI_API_KEY`, `CLOUDINARY_URL`
  - `FACEBOOK_APP_SECRET`, `FACEBOOK_VERIFY_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN`

## 3. Standalone Demo Guarantee
All public routes, `/dashboard?demo=1`, `/scan` sample plates, `/meal-lab`, `/foods`, `/analytics`, `/compare`, `/planner`, `/coach`, and `/whatsapp` operate cleanly in an isolated browser demo mode even if optional backend AI or WhatsApp credentials are absent.
