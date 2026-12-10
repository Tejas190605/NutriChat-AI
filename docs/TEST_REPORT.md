# NutriChat AI V3 — Verification & Test Report

**Production URL:** https://nutrichat-ai.vercel.app  
**Verified Code Revision (`main`):** `2d9e6a9` (`feat/v3-creative-redesign` `e2bb011` merged to `main`)  
**Vercel Production Deployment:** `dpl_AiBZ9ZNz89ceXWRs4C7TcM7y3az8` (`● Ready`, aliased to `https://nutrichat-ai.vercel.app`)  
**Vercel Preview Deployment:** `dpl_FMGEzR5Ks9Ud2MAP1NzXJrUNibM1` (`https://nutrichat-j3bbf13bp-tejas-projects-cd7ea585.vercel.app`)  
**Rollback Baseline References:** V1 `bf8aae7` (`dpl_6t4sYGmbxnLEiuvGuVdSxemR6AxC`), V2 `b344f64` (`dpl_6xDi7nudKG6RGRVZCStyixpKJZdv`)

---

## 1. Static Checks, Build & Unit Suites

| Check | Command | Scope & Outcome |
|---|---|---|
| TypeScript check | `cd frontend && npm run type-check` (`tsc --noEmit`) | **Passed** (`0` errors; verified on `e2bb011` / `2d9e6a9`) |
| ESLint | `cd frontend && npm run lint` (`next lint`) | **Passed** (`No ESLint warnings or errors`) |
| Frontend unit tests | `cd frontend && npm test` (`vitest run`) | **Passed** (`2` test files, `9` tests passed: `tests/nutrition-engine.test.tsx` `7/7` including automated 30/30 disk/uniqueness food asset audit, `tests/button.test.tsx` `2/2`; `0` skipped) |
| Frontend E2E (local) | `cd frontend && npx playwright test` | **Passed** (`5 passed (9.7s)` against `e2e/nutrichat-v2.spec.ts`) |
| Production Next.js build | `npx vercel deploy --prod --yes` (`dpl_AiBZ9ZNz89ceXWRs4C7TcM7y3az8`) | **Passed** (`● Ready`, `iad1` build machine) |
| Backend static typing | `cd backend && .\.venv\Scripts\python.exe -m mypy src/` | **Passed** (`Success: no issues found in 118 source files`) |
| Backend unit & security tests | `cd backend && .\.venv\Scripts\python.exe -m pytest tests/ -q` | **`30 passed, 29 skipped`** (`29` PostgreSQL-dependent integration tests skipped locally without a live Postgres instance; unit/security/legal/vision/webhook mock suites passed) |

---

## 2. Anonymous Production Playwright Verification (`https://nutrichat-ai.vercel.app`)

Executed from an unauthenticated headless Chrome session (`playwright`, `channel: "chrome"`) directly against `https://nutrichat-ai.vercel.app`:

- **Landing (`/`)**: Renders `"Know what's on your plate."` and `Explore Live Demo` CTA without sign-in.
- **Demo Entry (`/dashboard?demo=1`)**: Opens directly as `Guest Demo` with `0` occurrences of `"Tejas Admin"` or `"Administrator"`.
- **Meal Scanner (`/scan`)**: Displays `"Sample Pre-Annotated Analysis"` disclosure cleanly, renders 6 pre-annotated sample plates, switches samples, adjusts weights/cooking oil, and persists `Confirm & Save to Diary` into `/diary` (`Export CSV` verified).
- **Food Reference Explorer & Asset Integrity (`/foods`)**: Renders **30** unique base food cards (`apple.webp`, `banana.webp`, `black-coffee.webp`, `avocado.webp` verified present) and **60** food detail/action card links across base foods & scaling controls; subsequent scroll-triggered load check confirmed **`30 / 30` food images loaded (`broken: []`)** with `0` failed requests.
- **Meal Lab & 25 Scenarios (`/meal-lab`, `/meal-lab/NC-10`)**: Renders Portion Lab + all **25** scenario links (`NC-01`–`NC-25`); `/meal-lab/NC-10` renders `"Balanced Indian Thali — Dal, Sabzi, Rice & 2 Rotis"`.
- **Analytics Studio (`/analytics`)**: Renders **11** dynamic Recharts `<ResponsiveContainer>` charts + 30-day logging consistency heatmap (`12` total visualizations).
- **Compare, Planner, Progress, Coach, WhatsApp (`/compare`, `/planner`, `/progress`, `/coach`, `/whatsapp`)**: All routes load cleanly; Compare `Swap` verified; WhatsApp `"Interactive WhatsApp Workflow Demo — no live messages are sent"` disclosure verified.
- **Public & Legal Pages (`/features`, `/how-it-works`, `/about`, `/case-study`, `/privacy`, `/terms`)**: Load cleanly without console or HTTP errors.
- **Admin Guard (`/admin`)**: Unauthenticated access redirects to `https://nutrichat-ai.vercel.app/login?callbackUrl=%2Fadmin`.
- **Console / Runtime / Network Integrity**: `0` console errors, `0` uncaught page errors, `0` HTTP 4xx/5xx responses.
- **Responsive Overflow Check (Local 8-Viewport QA Matrix + Live Production 2-Viewport Matrix)**:
  - **Local V3 QA (`8` viewports)**: `0` horizontal overflow at `360×800`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1366×768`, `1440×900`, `1920×1080`.
  - **Live Production (`2` mobile viewports)**: `390×844` and `360×800` across `/`, `/dashboard?demo=1`, `/scan`, `/analytics`, `/case-study`, `/whatsapp` (`scrollWidth === innerWidth` on all `12 / 12` checks).

---

## 3. Live Lighthouse Measurements (`https://nutrichat-ai.vercel.app`, `2d9e6a9`)

Measured directly against live production `https://nutrichat-ai.vercel.app` using Chrome headless + Lighthouse CLI (`npx -y lighthouse`):

### Desktop
| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | **93** | **96** | **100** | **100** | 0.5 s | 0 | 210 ms |
| `/dashboard?demo=1` | **100** | **92** | **100** | **100** | 0.3 s | 0 | 0 ms |
| `/scan` | **88** | **93** | **100** | **100** | 0.6 s | 0 | 290 ms |
| `/analytics` | **100** | **92** | **100** | **100** | 0.3 s | 0 | 50 ms |
| `/case-study` | **100** | **94** | **100** | **100** | 0.3 s | 0 | 0 ms |

### Mobile
| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | **96** | **96** | **100** | **100** | 2.6 s | 0 | 70 ms |
| `/dashboard?demo=1` | **87** | **92** | **100** | **100** | 3.3 s | 0 | 260 ms |
| `/scan` | **98** | **96** | **100** | **100** | 1.2 s | 0 | 160 ms |
| `/analytics` | **75** | **96** | **100** | **100** | 3.4 s | 0 | 640 ms |
| `/case-study` | **93** | **94** | **100** | **100** | 3.1 s | 0 | 140 ms |

### Honest Performance & Accessibility Notes
- Every primary route achieved **`CLS = 0`**, **`Best Practices = 100`**, **`SEO = 100`**, and **`92–96` Accessibility**, with **96** Mobile Performance on `/` (`70 ms` TBT) and **98** on `/scan` (`1.2 s` LCP).
- `/analytics` Mobile Performance (`75`, `640 ms` TBT vs Desktop `100` / `50 ms` TBT) reflects rendering 11 interactive Recharts SVG instances + 30-day aggregation simultaneously under 4× CPU throttling rather than substituting static images.
- `/dashboard?demo=1` (`92` Accessibility) flags minor icon/contrast polish items inside dark secondary controls that can be tuned further in future iterations without affecting keyboard navigation or screen-reader ARIA structure.

---

## 4. Security & Privacy Verification
- Public demo routes (`/?`, `/dashboard?demo=1`, `/scan`, `/meal-lab`, `/foods`, `/analytics`, `/compare`, `/planner`, `/coach`, `/whatsapp`) store guest edits exclusively inside client-side browser storage and never mutate backend user accounts or expose PII.
- Administrative workspace (`/admin`) and `/dashboard/users` are excluded from consumer navigation and redirect unauthenticated sessions to `/login`.
- Backend security suite verifies JWT authorization, IDOR ownership guards, SSRF IP validation on remote image URLs, upload MIME/size enforcement, redacted WhatsApp diagnostics, and HMAC-SHA256 webhook verification.
