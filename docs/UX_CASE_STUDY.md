# NutriChat AI V3 — UI/UX Design Case Study

Published interactively at https://nutrichat-ai.vercel.app/case-study.

## 1. Honest Rejection of V2 & Root Cause Analysis
Although V2 resolved the unauthenticated identity leak (`"Tejas Admin"`) and separated routes, an unsparing production visual audit revealed clear product and design failures:
- **Food Photography Mismatches**: `Apple` and `Banana` shared `fruit-bowl.webp` (berries), `Black Coffee` displayed a milk latte art shot, `Avocado` displayed toast & eggs, and `Brown Rice` showed a salmon bowl.
- **Generic Admin Look & Weak Contrast**: Stacked `w-64` left-sidebar, monotonous warm-beige backgrounds across every page, 4-card KPI boxes, oversized uniform 3-column food cards, and a standard single calorie ring.

## 2. Visual Research & Gate 1 Three-Concept Exploration
Studied live references (Cal AI, MacroFactor, Lifesum, Foodvisor, Apple Health, Cronometer, YAZIO — documented in `docs/V3_VISUAL_RESEARCH.md`) and built **three genuinely distinct Chromium prototypes** before coding V3 (`docs/V3_CREATIVE_CONCEPTS.md`):
- **Concept A (`concept-a-editorial.png`)**: High-end Editorial Food Atelier (`Fraunces` + `Plus Jakarta Sans`, architectural hairlines, dark obsidian bands).
- **Concept B (`concept-b-ai-telemetry.png`)**: Minimal Futuristic AI Telemetry (`Space Grotesk` + `JetBrains Mono`, slim 64px icon rail, HUD viewfinder).
- **Concept C (`concept-c-wellness.png`)**: Contemporary Botanical Wellness Companion (centered serif display hero over expansive plate canvas, segmented macro orbit, floating pill dock, sticky food category rail).

**Winner (Atelier × Botanical Synthesis)**: Centered hero plate stage + `68px` Obsidian Desktop Icon Rail & Mobile Pill Dock + Segmented Nutrition Orbit Dashboard + Optical Camera Scanner + Sticky Category Food Index.

## 3. Verified Food Image Audit (30/30 Unique Assets)
All 30 base foods (`BASE-01`–`BASE-30`) were visually inspected on `docs/media/food-contact-sheet-1.png` and `docs/media/food-contact-sheet-2.png` (`docs/FOOD_IMAGE_AUDIT.md`), achieving zero duplicated images across unique base records.
