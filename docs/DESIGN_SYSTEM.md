# NutriChat AI — V3 Creative Design System

## 1. Creative Direction: Editorial Food Atelier × Botanical Intelligence
Synthesized from Gate 1 visual prototyping (`docs/V3_CREATIVE_CONCEPTS.md`), NutriChat V3 rejects uniform beige SaaS admin boxes in favor of high-contrast alternating surfaces, borderless culinary photography, orbital nutrient visualizations, and slim icon-rail ergonomics.

- **Core Rules**:
  1. **Surface Contrast**: Alternate bright museum Alabaster (`#FAF9F5`), Smoked Stone (`#EFECE3`), and deep Botanical Obsidian (`#0F211B`) across hero stages, scanner viewfinders, and analytical ribbons.
  2. **Honest Food Imagery Integrity**: Every unique base food record (`BASE-01`–`BASE-30`) has a dedicated, visually audited asset with zero cross-category duplicates; illustrative items (`BASE-03`) are disclosed explicitly.
  3. **Non-Judgmental Feedback**: Calories exceeding a target are explained neutrally without shaming labels or bright-red error alerts.
  4. **Ergonomic Navigation**: `70px` Obsidian desktop icon-rail (`⌘K` quick jump) + floating native-style mobile bottom dock with elevated camera scan orb.

---

## 2. Color Palette & Contrast Tokens

| Token | Hex | HSL | Usage |
|---|---|---|---|
| `--background` | `#FAF9F5` | `48 40% 97%` | Light paper canvas (Alabaster) |
| `--card` | `#FFFFFF` | `0 0% 100%` | Crisp elevated surfaces |
| `--secondary` | `#ECE8DD` | `45 25% 91%` | Smoked Stone alternating bands |
| `obsidian` | `#0F211B` | `160 38% 9%` | Hero plate viewfinder, Orbit canvas, desktop rail |
| `forest` | `#183E32` | `161 44% 17%` | Primary structural ink |
| `sage` | `#9AD18B` | `107 44% 68%` | Protein orbit, botanical verification accent |
| `tangerine` | `#D96B27` | `23 70% 50%` | Energy arc, italic display contrast, Scan CTA |
| `lavender` | `#8F82D1` | `250 47% 66%` | Fat orbit & comparative secondary metrics |

### Dark Theme (`Midnight Forest`)
- Canvas `#101C18` (`160 27% 9%`), Elevated `#162620`, Ink `#F4F1E8`, Accent `#9FD08D`.

---

## 3. Typography Stack
- **Display Serif (`--font-display`)**: `Fraunces` (normal + italic `400, 500, 600, 700`) — centered monumental headlines with italic terracotta accents.
- **UI Sans (`--font-sans`)**: `Plus Jakarta Sans` (`400, 500, 600, 700`).
- **Telemetry Mono (`--font-mono`)**: `JetBrains Mono` (`400, 500, 600`) paired with `.tabular-nums` on kcal, grams, and optical coordinates.
