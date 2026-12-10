# NutriChat AI — Design System (V2)

## 1. Brand Essence & Product Philosophy
NutriChat AI is a warm, intelligent, approachable food companion — designed with editorial clarity rather than clinical dashboards or fitness-bro neon aesthetics.

- **Core Principles**:
  1. **Editorial Calm**: Generous whitespace, warm natural paper surfaces, and clear visual hierarchy.
  2. **Honest Nutrition Intelligence**: Nutritional outputs are clearly framed as estimates with sources, assumptions, and uncertainty notes.
  3. **Non-Judgmental Tone**: Never label foods as "good", "bad", "guilty", or "clean". Never flash red solely because calories exceed a target.
  4. **Mobile-First Ergonomics**: Thumb-friendly bottom navigation with prominent Meal Scan action and >= 44px touch targets.

---

## 2. Color System

### Light Theme (Default Editorial Canvas)
| Token | Hex | HSL | Usage |
|---|---|---|---|
| `--bg-canvas` | `#F8F6EF` | `46 43% 95%` | Page background (Warm Ivory) |
| `--bg-surface` | `#FFFDF8` | `43 100% 99%` | Cards, elevated panels |
| `--bg-muted` | `#EFECE2` | `46 28% 91%` | Secondary surfaces, table headers |
| `--text-primary` | `#17221D` | `153 19% 11%` | Primary headings & body copy (Charcoal) |
| `--text-secondary` | `#47554C` | `141 9% 31%` | Supporting text |
| `--text-muted` | `#5F6E56` | `98 12% 38%` | Captions, metadata (WCAG AA >= 4.5:1 on ivory) |
| `--brand-forest` | `#183E32` | `161 44% 17%` | Primary CTA, brand accent (Forest Green) |
| `--brand-sage` | `#B6D7A8` | `102 38% 75%` | Soft botanical tint (Fresh Sage) |
| `--brand-tangerine` | `#D96B27` | `23 70% 50%` | Warm culinary highlight |
| `--brand-lavender` | `#8F82D1` | `250 47% 66%` | Secondary highlight (refined from `#B9AFE7` for contrast) |
| `--brand-lemon` | `#F2E6A5` | `51 74% 80%` | Warm badge highlight (Lemon Cream) |
| `--border-subtle` | `#E3DEC9` | `48 31% 84%` | Hairline borders |

### Dark Theme (Midnight Forest — Alternative)
| Token | Hex | HSL | Usage |
|---|---|---|---|
| `--bg-canvas` | `#101C18` | `160 27% 9%` | Page background (Midnight Forest) |
| `--bg-surface` | `#162620` | `158 27% 12%` | Cards, panels (Deep Pine) |
| `--bg-muted` | `#1E322A` | `156 25% 16%` | Elevated controls |
| `--text-primary` | `#F4F1E8` | `45 35% 93%` | Primary ink (Warm Cream) |
| `--text-secondary` | `#B8C5BA` | `129 11% 75%` | Secondary ink |
| `--brand-forest` | `#9FD08D` | `104 42% 69%` | Primary CTA in dark mode (Fresh Sage) |
| `--border-subtle` | `#284037` | `158 23% 20%` | Hairline borders |

### Semantic Nutrient Tokens
- **Energy (Calories)**: `#D96B27` (light) / `#F49A55` (dark)
- **Protein**: `#1B6B50` (light) / `#6ED0A6` (dark)
- **Carbohydrates**: `#B87D14` (light) / `#F2D27A` (dark)
- **Fats**: `#6E5BB5` (light) / `#B9AFE7` (dark)
- **Fiber**: `#4F772D` (light) / `#A3C985` (dark)
- **Hydration**: `#1F7A8C` (light) / `#7BC4D4` (dark)

---

## 3. Typography
- **Editorial Display (`--font-display`)**: `Fraunces` (500, 600, 700) — landing headlines, section titles, food stories.
- **UI Sans (`--font-sans`)**: `Plus Jakarta Sans` (400, 500, 600, 700) — navigation, cards, controls, body copy.
- **Tabular Numerals**: `.tabular-nums` (`font-variant-numeric: tabular-nums`) on all calorie, gram, and chart metrics so animated counters never jitter.

---

## 4. Spacing, Elevation & Motion Tokens
- **Radii**: `16px` (`rounded-2xl`) cards, `12px` (`rounded-xl`) inputs/buttons, `9999px` pills.
- **Elevation**: Soft warm border + subtle ambient shadow (`0 8px 30px -12px rgba(23, 34, 29, 0.08)`), avoiding heavy dark glassmorphism.
- **Motion Timings**:
  - Micro-interactions: `150ms` cubic-bezier `(0.22, 1, 0.36, 1)`
  - Component transitions: `260ms`
  - Route / drawer transitions: `320ms`
  - Continuous ambient motion: slow, low-amplitude, disabled automatically under `prefers-reduced-motion: reduce` or the in-app Reduced Motion setting.
