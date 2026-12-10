# NutriChat AI V2 — Verification & Test Report

**Production URL:** https://nutrichat-ai.vercel.app  
**Verified Production Revision:** `02032b4` (Vercel Deployment `dpl_8mj8A6QzDJZ64RnUKAcugQnR1fxW`, aliased `● Ready`)  
**Rollback Baseline Reference:** `bf8aae7` (Vercel Deployment `dpl_6t4sYGmbxnLEiuvGuVdSxemR6AxC`, `https://nutrichat-ntvah5mw7-tejas-projects-cd7ea585.vercel.app`)

---

## 1. Static Checks, Build & Unit Suites

| Check | Command | Scope & Outcome |
|---|---|---|
| TypeScript check | `cd frontend && npm run type-check` (`tsc --noEmit`) | **Passed** (0 errors; re-run post-final code edit `02032b4`) |
| ESLint | `cd frontend && npm run lint` (`next lint`) | **Passed** (`No ESLint warnings or errors`; re-run post-final code edit `02032b4`) |
| Frontend unit tests | `cd frontend && npm test` (`vitest run`) | **Passed** (`2` test files, `8` tests passed: `tests/nutrition-engine.test.tsx` `6/6`, `tests/button.test.tsx` `2/2`; 0 skipped) |
| Production Next.js build | `cd frontend && vercel deploy --prod --yes` (`dpl_8mj8A6QzDJZ64RnUKAcugQnR1fxW`) | **Passed** (47 App Router routes built cleanly on Vercel `iad1` in 1m 01s) |
| Backend static typing | `cd backend && .\.venv\Scripts\python.exe -m mypy src/` | **Passed** (`Success: no issues found in 118 source files`) |
| Backend unit & security tests | `cd backend && .\.venv\Scripts\python.exe -m pytest tests/ -q` | **`30 passed, 29 skipped`** (`29` database-backed integration tests skipped cleanly in local environment without a running PostgreSQL instance; unit/security/legal/vision/webhook mock suites passed) |

---

## 2. Anonymous Production Playwright Verification (`https://nutrichat-ai.vercel.app`, Revision `02032b4`)

Executed from an unauthenticated headless Chrome browser session (`playwright`, `channel: "chrome"`):

- **Landing (`/`)**: Renders `"Know what's on your plate."` and `Explore Live Demo` CTA without authentication.
- **Demo Entry (`/dashboard?demo=1`)**: Opens directly as `Guest Demo` with 0 references to `"Tejas Admin"` or `"Administrator"`.
- **Meal Scanner (`/scan`)**: Displays `"Sample Pre-Annotated Analysis"` disclosure cleanly; sample selection, dish inspection, and `Confirm & Save to Diary` persist into `/diary` (`Export CSV` verified).
- **Meal Lab & 25 Scenarios (`/meal-lab`, `/meal-lab/NC-10`)**: Displays all **25** scenario links (`NC-01`–`NC-25`) and renders `/meal-lab/NC-10` (`"Balanced Indian Thali — Dal, Sabzi, Rice & 2 Rotis"`) with HTTP 200.
- **Food Reference Explorer (`/foods`)**: Renders **30** unique base food cards (`BASE-01`–`BASE-30`) alongside scaling across 105 portion variants (`FD-001`–`FD-105`).
- **Analytics Studio (`/analytics`)**: Renders **11** interactive Recharts `<ResponsiveContainer>` charts plus the 30-day logging consistency heatmap (12 visualizations total) synchronized with live diary state.
- **Compare, Planner, Progress, Coach (`/compare`, `/planner`, `/progress`, `/coach`)**: Load cleanly with interactive swap, grocery aggregation, weight logs, and disclosed deterministic `Demo Insights` coach fallback when AI credentials are absent.
- **WhatsApp Simulator (`/whatsapp`)**: Renders explicit `"Interactive WhatsApp Workflow Demo — no live messages are sent"` disclosure.
- **Public & Legal Pages (`/features`, `/how-it-works`, `/about`, `/case-study`, `/privacy`, `/terms`)**: Load cleanly with HTTP 200.
- **Admin Guard (`/admin`)**: Unauthenticated access redirects to `https://nutrichat-ai.vercel.app/login?callbackUrl=%2Fadmin`.
- **Console / Runtime / Network Integrity**: `0` console errors, `0` uncaught page errors, `0` HTTP 4xx/5xx responses.
- **Mobile Responsive Width Verification (`scrollWidth === innerWidth`, 0px horizontal overflow)**:
  - `390×844`: `/`, `/dashboard?demo=1`, `/scan`, `/analytics`, `/case-study`, `/whatsapp` — all `390 / 390` px.
  - `360×800`: `/`, `/dashboard?demo=1`, `/scan`, `/analytics`, `/case-study`, `/whatsapp` — all `360 / 360` px.

*(Note: Local Playwright suite `frontend/e2e/nutrichat-v2.spec.ts` also passed `5/5` on `4706337` prior to the `next.config.mjs` Vercel tracing fix and `LandingShowcase.tsx` LCP/deferred-video optimization, after which the full unauthenticated production Playwright verification above passed against live `02032b4`.)*

---

## 3. Live Lighthouse Measurements (`https://nutrichat-ai.vercel.app`, Revision `02032b4`)

Measured directly against the live production deployment using Chrome headless + Lighthouse CLI (`npx -y lighthouse`):

### Desktop
| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | **97** | **98** | **100** | **100** | 0.5 s | 0 | 150 ms |
| `/dashboard?demo=1` | **100** | **100** | **100** | **100** | 0.7 s | 0 | 0 ms |
| `/scan` | **100** | **100** | **100** | **100** | 0.5 s | 0.001 | 0 ms |
| `/analytics` | **100** | **99** | **100** | **100** | 0.2 s | 0 | 40 ms |
| `/case-study` | **100** | **98** | **100** | **100** | 0.3 s | 0 | 0 ms |

### Mobile
| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | **70** | **98** | **100** | **100** | 1.4 s | 0 | 2,250 ms |
| `/dashboard?demo=1` | **91** | **96** | **100** | **100** | 2.6 s | 0 | 270 ms |
| `/scan` | **96** | **96** | **100** | **100** | 2.0 s | 0 | 210 ms |
| `/analytics` | **83** | **96** | **100** | **100** | 1.1 s | 0 | 640 ms |
| `/case-study` | **86** | **98** | **100** | **100** | 1.1 s | 0 | 540 ms |

### Performance Engineering Notes & Honest Trade-Offs
- Removing Framer Motion's initial `opacity: 0` wrapper from the hero headline/plate and deferring the 3.25 MB below-fold `/media/video/salad-prep.mp4` clip via `IntersectionObserver` improved `/` Mobile LCP from **3.7 s** to **1.4 s** and Desktop `/` Performance from **94** to **97**.
- On 4× CPU-throttled Mobile emulation, `/` TBT remains elevated (`2,250 ms`, predominantly `"Unattributable"` headless software rasterization / compositing work rather than JS execution, where total script evaluation across chunks is `620 ms`), and `/analytics` mobile TBT (`640 ms`, Performance `83` vs Desktop `100`) reflects mounting 11 interactive SVG Recharts instances concurrently rather than replacing charts with static images.

---

## 4. Security & Privacy Verification
- Public demo routes (`/?`, `/dashboard?demo=1`, `/scan`, `/meal-lab`, `/foods`, `/analytics`, `/compare`, `/planner`, `/coach`, `/whatsapp`) store guest edits exclusively inside client-side browser storage and never mutate backend user accounts or expose PII.
- Administrative workspace (`/admin`) and `/dashboard/users` are excluded from consumer navigation and redirect unauthenticated sessions to `/login`.
- Backend security suite verifies JWT authorization, IDOR ownership guards, SSRF IP validation on remote image URLs, upload MIME/size enforcement, redacted WhatsApp diagnostics, and HMAC-SHA256 webhook verification.
