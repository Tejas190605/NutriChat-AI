# NutriChat AI

**Know what's on your plate.** Snap a meal, inspect spatially annotated dishes, scale chapati/oil portions live, and explore honest nutrition intelligence — re-engineered for V3 as an **Editorial Food Atelier × Botanical Intelligence** experience built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **FastAPI**, **PostgreSQL**, and **Redis**.

- **Live Application:** https://nutrichat-ai.vercel.app
- **Interactive Guest Demo (No Sign-Up):** https://nutrichat-ai.vercel.app/dashboard?demo=1
- **Public UI/UX Case Study (V3 Creative Process):** https://nutrichat-ai.vercel.app/case-study
- **Live Production Walkthrough Video (58.8 s):** [Walkthrough & Visual Evidence](docs/media/README.md)

---

## V3 Showcase (Live Production Captures)

![NutriChat AI V3 Editorial Landing Page](docs/screenshots/after/live-prod-landing.png)

![NutriChat AI V3 Botanical Obsidian Dashboard](docs/screenshots/after/live-prod-dashboard.png)

![NutriChat AI V3 Optical Meal Scanner](docs/screenshots/after/live-prod-scan.png)

<details>
<summary>Food Explorer (30/30 Audited Media), Mobile Experience & Gate-1 Concepts</summary>

![NutriChat AI V3 Food Explorer](docs/screenshots/after/live-prod-foods.png)

![NutriChat AI V3 Mobile Dashboard (390x844)](docs/screenshots/after/live-prod-mobile-dashboard.png)

![30/30 Audited Food Assets Contact Sheet 1](docs/media/food-contact-sheet-1.png)

![30/30 Audited Food Assets Contact Sheet 2](docs/media/food-contact-sheet-2.png)

</details>

> **Portfolio & Clinical Boundary Notice:** NutriChat AI is an educational self-tracking and portfolio demonstration platform, not a clinical nutrition or diagnostic service. Nutritional outputs are estimates — not medical advice — and food photographs cannot reveal hidden cooking oils, exact gram weights, or trace allergens. `BASE-03` (`Egg Whites`) uses a clearly labeled illustrative image (`egg-whites.webp`), while the remaining 29 base foods use audited editorial photographs. Live outbound Meta WhatsApp delivery requires WhatsApp Business verification; `/whatsapp` runs an interactive workflow simulator.

---

## V3 Architecture & Design Highlights

- **Editorial Brand & Visual System**: Custom `NutriChat.` SVG wordmark & botanical glyph, Crisp Alabaster (`#FAF9F5`) paper ground paired with high-contrast Botanical Obsidian (`#0F211B`) stage canvases, Warm Stone (`#EFECE3`) inset surfaces, `Fraunces` editorial display typography, `Plus Jakarta Sans` UI sans, and `JetBrains Mono` tabular metrics.
- **Botanical Icon-Rail App Shell**: `70px` dark Obsidian desktop dock (`⌘K` Command Palette + breadcrumb bar) and mobile bottom bar with elevated Terracotta camera Scan orb (`360×800` to `1920×1080` overflow-free).
- **Flagship Optical AI Meal Scanner (`/scan`)**: 6 pre-annotated sample plates (`Home Thali`, `Masala Dosa`, `Salmon Bowl`, `Chicken Salad`, `Kanda Poha`, `Egg Breakfast`) with optical corner reticles, bi-directional dish callouts, drag-and-drop / mobile camera upload, portion & 0–3 tsp cooking oil sliders, uncertainty notes, and explicit diary logging with Undo.
- **30/30 Audited Food Reference Explorer (`/foods`, `/foods/[id]`)**: Every mismatched V2 image (`Apple`, `Banana`, `Black Coffee`, `Avocado`, `Brown Rice`, `Egg Whites`, `Peanut Butter`, etc.) was audited and replaced with a verified unique WebP (`900×675`) alongside a sticky Category Rail, instant quick-search, and slide-out Scale & Log drawer spanning 105 portion variants (`FD-001`–`FD-105`).
- **Today Botanical Orbit (`/dashboard?demo=1`)**: Interactive 3-ring Segmented Nutrition Orbit (`Calories`, `Protein`, `Carbs/Fat`), inline hydration controls, `Today's Plate Log`, 7-day SVG intake rhythm, and 60-second tour.
- **Portion Lab & 25 Scenarios (`/meal-lab`, `/meal-lab/[id]`)**: Visual schematic SVG plate assembly with real-time macro breakdown + dedicated explorer for all 25 scenarios (`NC-01`–`NC-25`).
- **Analytics Studio, Compare, Planner & Ask NutriChat (`/analytics`, `/compare`, `/planner`, `/coach`)**: 12 Recharts + heatmap visualizations with Obsidian metric ribbon and custom dark tooltips, side-by-side comparison, 7-day planner + grocery list, and diary-grounded Q&A (`Demo Insights` fallback when AI credentials are absent).
- **WhatsApp Workflow Simulator (`/whatsapp`)**: 3 interactive phone conversation threads mirroring NutriChat's HMAC-SHA256 verified FastAPI webhook state machine.

---

## Documentation Index

- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — Color tokens, typography, surfaces, and iconography
- [docs/UX_CASE_STUDY.md](docs/UX_CASE_STUDY.md) — V2 critique, visual research, Concept A/B/C study, and V3 execution
- [docs/V3_VISUAL_RESEARCH.md](docs/V3_VISUAL_RESEARCH.md) — Browser-inspected product & editorial design study
- [docs/V3_CREATIVE_CONCEPTS.md](docs/V3_CREATIVE_CONCEPTS.md) — Gate 1 concept prototypes & visual rubric rationale
- [docs/FOOD_IMAGE_AUDIT.md](docs/FOOD_IMAGE_AUDIT.md) — Complete V2 -> V3 30/30 food asset audit & provenance mapping
- [docs/ASSET_CREDITS.md](docs/ASSET_CREDITS.md) — License and source attribution for all food photos, video, and illustrations
- [docs/TEST_REPORT.md](docs/TEST_REPORT.md) — TypeScript, ESLint, Vitest, Playwright, MyPy, Pytest, and live Lighthouse results
- [docs/NUTRITION_METHODOLOGY.md](docs/NUTRITION_METHODOLOGY.md) · [docs/AI_ANALYSIS_PIPELINE.md](docs/AI_ANALYSIS_PIPELINE.md) · [docs/WHATSAPP_INTEGRATION.md](docs/WHATSAPP_INTEGRATION.md) · [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

---

## Local Development & Verification

```powershell
# Frontend
cd frontend
npm ci
npm run lint
npm run type-check
npm test
npm run build
npm run e2e

# Backend (optional for live PostgreSQL / Redis auth & persistence)
cd backend
.\.venv\Scripts\python.exe -m mypy src/
.\.venv\Scripts\python.exe -m pytest tests/ -q
```

---

## AI-Assisted Development Disclosure
NutriChat AI V3 was directed, visually audited, implemented, and verified by Tejas Sawant using AI-assisted software engineering workflows, combining human creative direction, real competitor visual research, concept prototyping, security review, automated Playwright/Lighthouse checks, and iterative visual QA passes.
