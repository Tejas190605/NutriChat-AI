# NutriChat AI — V2 Redesign Changelog

## Summary of V1 → V2 Transformation
- **Visual Identity**: Replaced generic dark-slate neon-cyan SaaS cards with a light-first Warm Ivory (`#F8F6EF`) & Forest Green (`#183E32`) editorial palette, paired with a Midnight Forest (`#101C18`) dark alternative, `Fraunces` display typography, `Plus Jakarta Sans` UI copy, custom `BrandMark` SVG, and tabular numerals.
- **Navigation & Identity Safety**:
  - Removed `"Tejas Admin"` / `"Administrator"` fallback for unauthenticated visitors; replaced with neutral `"Guest Demo"` identity.
  - Gated `/admin` and `/dashboard/users` strictly behind `isAuthenticated && user.role === "admin"` and removed admin links from normal consumer navigation.
  - Added collapsible consumer sidebar (`Today`, `Scan Meal`, `Food Diary`, `Explore Foods`, `Meal Lab`, `Analytics`, `Compare`, `Progress`, `Meal Planner`, `Nutrition Coach`, `Goals`, `Settings`) and mobile thumb-zone bottom bar with central `Scan` button + `More` drawer.
- **Public Storytelling & Media**:
  - Built cinematic landing page (`/`) with interactive Indian Thali & Masala Dosa plate markers, Portion Lab mini-slider, local Pexels salad-prep video with poster & pause control, and zero heavy chart bundle on `/`.
  - Bundled 23 optimized WebP food photos and 1 SD MP4 video locally in `frontend/public/media/`.
  - Added `/features`, `/how-it-works`, `/whatsapp`, `/about`, `/case-study`, `/privacy`, `/terms`, and `/data-deletion`.
- **Flagship Product Workspaces**:
  - **Today (`/dashboard`)**: Calm calorie ring, distinct macro bars, hydration tracker, meal slots, concise daily insight, 7-day snapshot, and 60s guided tour.
  - **Meal Scanner (`/scan`)**: Pre-annotated interactive SVG hotspot overlays, drag/drop & camera upload, gram & cooking oil sliders, uncertainty notes, and explicit confirmation with Undo.
  - **Meal Lab (`/meal-lab`, `/meal-lab/[id]`)**: Interactive Portion Lab meal builder + all 25 scenarios.
  - **Food Explorer (`/foods`, `/foods/[id]`)**: Honestly distinguishes 30 unique base foods & 105 portion variants, with unit/gram scaling and favorites.
  - **Analytics Studio (`/analytics`)**: 12 interactive Recharts visualizations + accessible data table toggle + CSV export synced live to diary edits.
  - **Diary (`/diary`, `/meals/[id]`), Compare (`/compare`), Planner (`/planner`), Progress (`/progress`), Coach (`/coach`), Goals (`/goals`), Profile (`/profile`), Settings (`/settings`)**.
