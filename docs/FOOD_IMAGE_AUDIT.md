# NutriChat AI V3 — Complete Food Image Mapping & Integrity Audit

Every base food record (`BASE-01`–`BASE-30`) and sample meal plate was audited visually via rendered Chromium contact sheets (`docs/media/food-contact-sheet-1.png` and `food-contact-sheet-2.png`). No image was accepted by filename alone.

## 1. Audited Base Foods (`BASE-01` to `BASE-30`)

| ID | Food Name | Old V2 Asset | Visual Bug Found in V2 | New Verified V3 Asset | Source / Provenance | Match Quality |
|---|---|---|---|---|---|---|
| `BASE-01` | Rolled Oats | `oatmeal-berries.webp` | Showed 85% blackberries/raspberries | `/media/foods/rolled-oats.webp` | Unsplash · Creamy rolled oats bowl | Exact |
| `BASE-02` | Whole Egg (Boiled) | `eggs-toast.webp` | Showed fried egg on toast | `/media/foods/boiled-eggs.webp` | Unsplash · Halved hard-boiled eggs | Exact |
| `BASE-03` | Egg Whites | `eggs-toast.webp` | Duplicated fried egg on toast | `/media/foods/egg-whites.webp` | Original studio visual (`provenance: "illustration"`) · Pure yolk-free egg-white omelet & white halves | Exact (disclosed) |
| `BASE-04` | Grilled Chicken Breast | `chicken-salad.webp` | Mixed salad greens instead of plain chicken | `/media/foods/grilled-chicken.webp` | Wikimedia Commons CC BY 2.0 · Sliced grilled chicken breast | Exact |
| `BASE-05` | Wild Atlantic Salmon | `salmon-bowl.webp` | Full rice & edamame bowl | `/media/foods/salmon-fillet.webp` | Wikimedia Commons CC0 · Grilled salmon fillet | Exact |
| `BASE-06` | Paneer (Low-Fat) | `paneer-curry.webp` | Heavy orange restaurant gravy | `/media/foods/paneer-cubes.webp` | Wikimedia Commons · Fresh paneer block & cubes | Exact |
| `BASE-07` | Greek Yogurt (0%) | `yogurt-berries.webp` | Bowl dominated by dark berries | `/media/foods/greek-yogurt.webp` | Unsplash · Thick Greek yogurt bowl | Exact |
| `BASE-08` | Firm Tofu | `tofu-scramble.webp` | Mixed corn/tomato salad bowl | `/media/foods/tofu-cubes.webp` | Unsplash · Pan-seared tofu cubes | Exact |
| `BASE-09` | Cooked Quinoa | `veggie-bowl.webp` | Roasted vegetable bowl hiding grain | `/media/foods/cooked-quinoa.webp` | Wikimedia Commons CC BY-SA 3.0 · Cooked tricolor quinoa | Exact |
| `BASE-10` | Steamed Basmati Rice | `dal-rice.webp` | Full multi-dish Indian thali | `/media/foods/basmati-rice.webp` | Unsplash · Steamed white rice bowl | Exact |
| `BASE-11` | Brown Rice (Cooked) | `salmon-bowl.webp` | Showed salmon poke bowl! | `/media/foods/brown-rice.webp` | Wikimedia Commons CC BY 2.0 · Cooked brown rice bowl | Exact |
| `BASE-12` | Whole Wheat Roti (Chapati) | `roti-sabzi.webp` | Mostly curry bowl + rice | `/media/foods/chapati-roti.webp` | Wikimedia Commons · Warm puffed whole-wheat chapatis | Exact |
| `BASE-13` | Moong Dal (Cooked) | `dal-rice.webp` | Showed whole thali (repeated) | `/media/foods/moong-dal.webp` | Wikimedia Commons CC BY-SA 4.0 · Cooked yellow dal tadka | Exact |
| `BASE-14` | Rajma (Kidney Bean Curry) | `rajma-chawal.webp` | Old image showed pale yellow curry | `/media/foods/rajma-chawal.webp` | Wikimedia Commons · Authentic red kidney bean Rajma Masala | Exact |
| `BASE-15` | Chickpeas (Boiled) | `chickpea-bowl.webp` | Accurate chickpeas | `/media/foods/chickpea-bowl.webp` | Unsplash · Boiled chickpeas bowl | Exact |
| `BASE-16` | Whey Protein Isolate | `smoothie-bowl.webp` | Showed pink berry smoothie bowl! | `/media/foods/whey-protein.webp` | Unsplash · Protein powder scoop | Exact |
| `BASE-17` | Banana | `fruit-bowl.webp` | **Unacceptable**: Showed berries! | `/media/foods/banana.webp` | Unsplash · Fresh ripe yellow banana | Exact |
| `BASE-18` | Apple | `fruit-bowl.webp` | **Unacceptable**: Showed berries! | `/media/foods/apple.webp` | Wikimedia Commons · Fresh red apples | Exact |
| `BASE-19` | Blueberries & Mixed Berries | `fruit-bowl.webp` | Over-reused across Banana & Apple | `/media/foods/blueberries.webp` | Unsplash · Fresh blueberries in scoop | Exact |
| `BASE-20` | Avocado | `avocado-eggs.webp` | **Unacceptable**: Showed toast & boiled eggs | `/media/foods/avocado.webp` | Unsplash · Single & halved avocado | Exact |
| `BASE-21` | Almonds (Roasted) | `almonds-nuts.webp` | Accurate roasted almonds | `/media/foods/almonds-nuts.webp` | Unsplash · Roasted whole almonds | Exact |
| `BASE-22` | Peanut Butter (Natural) | `almonds-nuts.webp` | **Unacceptable**: Showed whole almonds! | `/media/foods/peanut-butter.webp` | Unsplash · Creamy peanut butter jar & spoon | Exact |
| `BASE-23` | Steamed Broccoli | `fresh-vegetables.webp` | Mixed root veggies / pepper | `/media/foods/broccoli.webp` | Unsplash · Steamed green broccoli florets | Exact |
| `BASE-24` | Spinach & Greens Sabzi | `fresh-vegetables.webp` | Showed mixed broccoli/carrots | `/media/foods/spinach-sabzi.webp` | Wikimedia Commons · Palak spinach greens curry | Exact |
| `BASE-25` | Sweet Potato (Baked) | `fresh-vegetables.webp` | Showed mixed raw veggies | `/media/foods/sweet-potato.webp` | Wikimedia Commons · Fresh orange sweet potatoes | Exact |
| `BASE-26` | Masala Dosa (with Potato Filling) | `masala-dosa.webp` | Accurate dosa platter | `/media/foods/masala-dosa.webp` | Unsplash · Crisp masala dosa, sambar & chutneys | Exact |
| `BASE-27` | Idli & Sambar | `idli-sambar.webp` | Accurate idli platter | `/media/foods/idli-sambar.webp` | Unsplash · Steamed idlis & chutneys | Exact |
| `BASE-28` | Whole-Wheat Pasta (Tomato Basil) | `pasta-basil.webp` | Accurate tomato pasta | `/media/foods/pasta-basil.webp` | Unsplash · Whole-wheat tomato basil pasta | Exact |
| `BASE-29` | Green Tea (Brewed) | `green-tea.webp` | Accurate brewed green tea | `/media/foods/green-tea.webp` | Unsplash · Brewed green tea glass cup | Exact |
| `BASE-30` | Black Coffee (Unsweetened) | `black-coffee.webp` | **Unacceptable**: Showed milk latte art! | `/media/foods/black-coffee.webp` | Unsplash · Pure black coffee overhead | Exact |

## 2. Additional Verified Dish & Scenario Assets
- `/media/foods/curd-dahi.webp` — Traditional earthen curd/dahi (Wikimedia Commons)
- `/media/foods/poha-breakfast.webp` — Cooked Kanda Poha breakfast (Wikimedia Commons CC BY-SA 4.0)
- `/media/foods/upma-bowl.webp` — South Indian Upma on banana leaf (Wikimedia Commons)
- `/media/foods/dhokla-platter.webp` — Spongy Khaman Dhokla platter (Wikimedia Commons)
- `/media/foods/khichdi-bowl.webp` — Cooked Dal Khichdi bowl (Wikimedia Commons)
- `/media/foods/paratha-plate.webp` — Whole-wheat triangular paratha with curd (Wikimedia Commons)
- `/media/foods/sprouts-bowl.webp` — Fresh sprouted legumes (Wikimedia Commons)
- Plus composite meal photos: `dal-rice.webp`, `indian-thali.webp`, `paneer-curry.webp`, `roti-sabzi.webp`, `chicken-salad.webp`, `salmon-bowl.webp`, `eggs-toast.webp`, `avocado-eggs.webp`, `oatmeal-berries.webp`, `smoothie-bowl.webp`, `yogurt-berries.webp`, `tofu-scramble.webp`, `veggie-bowl.webp`.

Zero base food (`BASE-01`..`BASE-30`) shares a duplicate image filename.
