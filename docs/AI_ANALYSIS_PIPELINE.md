# NutriChat AI — AI Analysis & Vision Pipeline

## 1. End-to-End Flow
1. **Untrusted Input Validation**:
   - Frontend `/scan` validates MIME type (`image/jpeg`, `image/png`, `image/webp`) and file size (`<= 10 MB`).
   - Backend `preprocess_image()` (`backend/src/services/vision/preprocessing.py`) re-encodes uploads with Pillow (`max_size=(800, 800)` JPEG) to strip malformed headers and limit image dimensions.
   - External URLs (when used server-side) pass `GeminiProvider.validate_image_url()` to block loopback, link-local, and private IP SSRF targets.
2. **Pre-Annotated Sample Plates vs Arbitrary Uploads**:
   - Preloaded samples (`SAMPLE_SCAN_MEALS`: Balanced Indian Home Thali, Crispy Masala Dosa, Salmon Bowl, Chicken Salad) include verified normalized SVG region coordinates (`region: { x, y, w, h }`) and explicit `"Sample Pre-Annotated Analysis"` disclosure.
   - Arbitrary uploaded photos call `POST /api/v1/vision/upload` followed by `POST /api/v1/ai/analyze-meal` when authenticated. When unauthenticated or when AI providers are unavailable, `/scan` honestly falls back to manual dish entry rather than inventing bounding boxes.
3. **Structured Nutrition Output**:
   - `GeminiNutritionEngine` (`backend/src/services/nutrition/gemini_nutrition.py`) requests structured JSON (`food_name`, `estimated_calories`, `protein_g`, `carbs_g`, `fat_g`, `fiber_g`, `sugar_g`, `sodium_mg`, `serving_size`, `confidence`, `reasoning`) wrapped in circuit-breaker and timeout resilience.
4. **Human-in-the-Loop Confirmation**:
   - Every detected item can be renamed, weight-adjusted in grams, oil-adjusted (`0–3 tsp`), or removed before explicit diary confirmation.
