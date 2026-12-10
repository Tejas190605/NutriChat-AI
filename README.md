# NutriChat AI

**Know what's on your plate.** Snap a meal, review detected dishes, adjust portion weights and cooking oil assumptions, and track nutrition trends — built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **FastAPI**, **PostgreSQL**, and **Redis**.

- **Live Application:** https://nutrichat-ai.vercel.app
- **Interactive Guest Demo (No Sign-Up):** https://nutrichat-ai.vercel.app/dashboard?demo=1
- **Public UI/UX Case Study:** https://nutrichat-ai.vercel.app/case-study
- **Product Walkthrough:** [Walkthrough & Screenshot Sequence](docs/media/README.md)

---

## Redesigned V2 Showcase

![NutriChat AI V2 Editorial Landing Page](docs/screenshots/after/01-landing-desktop.png)

![NutriChat AI V2 Today Dashboard](docs/screenshots/after/02-dashboard-desktop.png)

![NutriChat AI V2 Interactive Meal Scanner](docs/screenshots/after/03-scan-desktop.png)

<details>
<summary>Analytics Studio & Mobile Responsive Views</summary>

![NutriChat AI V2 Analytics Studio](docs/screenshots/after/05-analytics-desktop.png)

![NutriChat AI V2 Mobile Dashboard (390x844)](docs/screenshots/after/11-dashboard-mobile.png)

</details>

> **Portfolio & Clinical Boundary Notice:** NutriChat AI is an educational self-tracking and portfolio demonstration platform, not a clinical nutrition or diagnostic service. Nutritional outputs are estimates — not medical advice — and food photographs cannot reveal hidden cooking oils, exact gram weights, or trace allergens. Live outbound Meta WhatsApp delivery requires WhatsApp Business verification; the `/whatsapp` route provides an interactive workflow simulator.

---

## Core Functionality

- **Flagship AI Meal Scanner (`/scan`)**: Pre-annotated Indian & international sample plates (Balanced Indian Home Thali, Crispy Masala Dosa & Sambar, Salmon Bowl, Grilled Chicken Salad) with bi-directional SVG hotspot overlays, drag-and-drop / mobile camera upload, editable dish weights, 0–3 tsp cooking oil slider, uncertainty disclosures, and explicit diary logging with Undo.
- **Portion Lab & 25 Meal Scenarios (`/meal-lab`, `/meal-lab/[id]`)**: Assemble custom plates from searchable ingredients with gram & documented household unit scaling, compare common choices (`1 vs 2 chapatis`, cooking oil impact), and explore all 25 scenarios (`NC-01`–`NC-25`).
- **Today Dashboard (`/dashboard?demo=1`)**: Calm daily calorie ring, distinct macro & fiber progress bars, hydration controls, meal-slot cards with real food photography, concise daily observation, 7-day intake snapshot, and a 60-second guided product tour.
- **Food Diary & Meal Details (`/diary`, `/meals/[id]`)**: Day-by-day timeline and compact table views, inline edits, copy-to-date, CSV export, and real-time recalculation across shared state.
- **Visual Food Explorer (`/foods`, `/foods/[id]`)**: Search and filter **30 unique base foods** and **105 portion-variant records** (`FD-001`–`FD-105`) with cuisine tags, favorites, and portion scaling.
- **Nutrition Analytics Studio (`/analytics`)**: **12 interactive Recharts visualizations** across 7d / 14d / 30d windows, 30-day logging consistency heatmap, accessible data table toggle, and CSV export.
- **Meal, Food & Day Comparison (`/compare`)**: Side-by-side comparison per serving, per 100g, or across diary days with neutral trade-off summaries.
- **Weekly Meal Planner & Ask NutriChat (`/planner`, `/coach`)**: 7-day meal calendar with aggregated grocery checklist (separate from consumed meals) and diary-grounded Q&A (`Demo Insights` fallback when AI credentials are absent).
- **WhatsApp Workflow Simulator (`/whatsapp`)**: 7-step interactive phone-thread simulator mirroring NutriChat's HMAC-SHA256 verified FastAPI webhook state machine.

---

## Architecture & Security

- **Frontend (`frontend/`)**: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS (light-first Warm Ivory `#F8F6EF` & Forest Green `#183E32` + Midnight Forest `#101C18` dark theme), Framer Motion (`prefers-reduced-motion` aware), Recharts, TanStack Query, Axios with token refresh.
- **Backend (`backend/`)**: FastAPI, async SQLAlchemy + Alembic migrations, PostgreSQL, Redis, JWT RBAC (`require_admin` on `/api/v1/whatsapp/admin/*`), Pillow upload preprocessing, SSRF IP validation (`GeminiProvider.validate_image_url`), IDOR image ownership checks, and HMAC-SHA256 Meta webhook verification.

For deeper engineering and methodology docs, see:
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- [docs/UX_CASE_STUDY.md](docs/UX_CASE_STUDY.md)
- [docs/ASSET_CREDITS.md](docs/ASSET_CREDITS.md)
- [docs/NUTRITION_METHODOLOGY.md](docs/NUTRITION_METHODOLOGY.md)
- [docs/AI_ANALYSIS_PIPELINE.md](docs/AI_ANALYSIS_PIPELINE.md)
- [docs/WHATSAPP_INTEGRATION.md](docs/WHATSAPP_INTEGRATION.md)
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- [docs/TEST_REPORT.md](docs/TEST_REPORT.md)

---

## Local Development

```powershell
# Frontend
cd frontend
npm ci
npm run dev

# Backend (optional for live auth & persistence)
cd backend
.\.venv\Scripts\python.exe -m uvicorn src.main:app --host 127.0.0.1 --port 8000 --reload
```

## Verification Commands

```powershell
# Frontend
cd frontend
npm run lint
npm run type-check
npm test
npm run build
npm run e2e

# Backend
cd backend
.\.venv\Scripts\python.exe -m mypy src/
.\.venv\Scripts\python.exe -m pytest tests/ -q
```

---

## AI-Assisted Development Disclosure
NutriChat AI V2 was designed, implemented, audited, and verified by Tejas Sawant using AI-assisted software engineering workflows, pairing human product direction and security/UX reviews with automated TypeScript, Vitest, Pytest, Playwright, and Lighthouse verification.
