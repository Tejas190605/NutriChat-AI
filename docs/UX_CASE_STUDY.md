# NutriChat AI — UI/UX Design Case Study

The full interactive visual version of this case study is published at:
`https://nutrichat-ai.vercel.app/case-study`

## 1. Original UX Audit (`docs/screenshots/baseline/`)
- **Overloaded Main Dashboard**: V1 stacked summary KPIs, charts, 25 nutrition scenarios, a meal/day comparison widget, a full data table, and food reference search inside `/dashboard`.
- **Unauthenticated Identity Bug**: V1's topbar displayed `"Tejas Admin / Administrator"` and `"2"` fake notifications even in guest demo mode.
- **Mobile Overflow**: At `390×844`, the V1 profile `<select>` overflowed the viewport horizontally (`docs/screenshots/baseline/07-dashboard-mobile.png`).
- **Mock-Only Scanner & Empty Analytics**: V1 `/dashboard/meal-analysis` relied on a hardcoded `setTimeout` mock; V1 `/dashboard/analytics` rendered an empty chart container without authentication.

## 2. Design Decisions
- **Warm Editorial Identity**: Light-first Warm Ivory (`#F8F6EF`), Forest Green (`#183E32`), Fresh Sage (`#B6D7A8`), Tangerine (`#D96B27`), Soft Lavender (`#8F82D1`), and Midnight Forest (`#101C18`) dark theme.
- **Non-Judgmental Feedback**: Replaced punitive red indicators and moral food terminology with neutral calorie variance and educational portion controls.
- **Honest Spatial Overlays**: Interactive hotspots appear only on pre-annotated sample plates with verified coordinates (`Balanced Indian Home Thali`, `Masala Dosa`, `Salmon Bowl`, `Chicken Salad`), never fabricated on arbitrary uploads.
- **Performance Discipline**: Heavy Recharts visualizations are isolated to `/analytics`, `/compare`, and `/progress`, keeping `/` fast with lightweight SVG visuals and local WebP/MP4 media.
