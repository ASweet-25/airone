## AIRONÉ Product Catalog Rebuild

Replace the current 21-product music-themed catalog with the authoritative product list. Three lines only: **Signature**, **Boutique Collection**, and **The System** (diffusers).

---

### 1. Signature Fragrances (replaces "Tracks")

Four products, keeping the internal `category: "tracks"` slug so existing routes/nav keep working. URL: `/collections/signature` (rename from `/collections/tracks`).

| Slug | Name | Tagline | Notes | Perfect For |
|---|---|---|---|---|
| `aironé-no-1` | Aironé No. 1 — Modern Luxury | Sophisticated. Effortlessly upscale. | Orange · Tropical Fruits · Leather · Cardamom · Vetiver · Violet · Sandalwood · Iris · Cedar | Living Rooms · Entryways · Offices · Open Concept Homes |
| `aironé-no-2` | Aironé No. 2 — Timeless Woods | Warm. Grounded. Refined. | Cardamom · Cucumber · Amber · Leather · Violet · Musk · Sandalwood · Cedar · Fir | Offices · Libraries · Bedrooms · Luxury Homes |
| `aironé-no-3` | Aironé No. 3 — Lasting Impression | Warm. Elegant. Memorable. | Saffron · Almond · Jasmine · Cedarwood · Ambergris · Caramel | Living Rooms · Master Bedrooms · Luxury Retail · Boutique Spaces |
| `aironé-no-4` | Aironé No. 4 — Coastal Retreat | Fresh. Relaxing. Inviting. | Melon · Peach · Apple · Mimosa · Tuberose · Freesia · Lily of the Valley · Sandalwood · Musk · Moss | Bathrooms · Vacation Homes · Airbnb · Entryways · Hospitality |

Add a new `profile: string[]` field on `Product` to render the "Profile" chips (e.g. Bright Citrus / Soft Leather / Warm Woods) and a `perfectFor: string[]` field for the checkmark list. Both surface on the PDP and the collection card hover state.

### 2. Boutique Collection (replaces "Features")

Four placeholders — `category: "features"`, URL `/collections/boutique`:

- `boutique-no-01` — Boutique No. 01 — *Name coming soon* — collaborator "Aroma Country"
- `boutique-no-02` — Boutique No. 02 — *Name coming soon* — collaborator "Aroma Country"
- `boutique-no-03` — Boutique No. 03 — *Name coming soon* — collaborator "Aroma Country"
- `boutique-no-04` — Boutique No. 04 — *Name coming soon* — collaborator "Aroma Country"

Each PDP shows a "Name coming soon" badge in place of a scent description; buy buttons are visible but the card carries a small "In development" chip so they don't feel finished.

### 3. Drop "Genres" entirely

Delete all 6 GENRES products (HOUSE, LOFI, SOUL, NOIR, AMBIENT, VINYL). Remove the `/collections/genres` route file, drop the `"genres"` value from `ProductCategory`, and strip the Genres section from the homepage, header nav, and footer.

### 4. The System — Diffusers (rename + prune)

Keep 4, remove 2:

| Old SKU | New name | Slug |
|---|---|---|
| j-d116 | **Aironé Essential** | `aironé-essential` |
| j326 | **Aironé Studio** | `aironé-studio` |
| H333L (was J-H333L) | **Aironé Home** | `aironé-home` |
| j316 | **Aironé Estate** | `aironé-estate` |

Delete SJ300F and SJ5000. Keep the current SKU visible as a small "Model: J-D116" line on the PDP for continuity.

### 5. Nav, homepage, footer

- **Header SHOP menu**: Signature · Boutique · The System · Gift Sets. Remove "Genres" and "Features" (Features → Boutique).
- **Footer Shop column**: same three lines.
- **Homepage**: replace the "Tracks / Genres / Features" three-card block with a two-card block (Signature + Boutique) plus a demoted diffuser row. The vinyl/mood tiles referencing GENRES are removed.
- **Gift Sets**: the Track Sampler is retitled "The Signature Sampler" (4 × 2ml of No. 1–4).

### Out of scope
- New photography (existing scent JPEGs are reused as placeholders and re-mapped so No. 1 gets the citrus/leather image, No. 4 gets the fresh/floral, etc.).
- Real pricing changes beyond what already exists — Signature keeps the current 50ml/100ml tiering, Boutique inherits the Features price band, diffusers keep their current prices.
- Product detail page layout redesign (only new fields are wired into the existing layout).

---

### Technical section

**Files edited**
- `src/lib/mock-data.ts` — rewrite `products` array; add `profile?: string[]` and `perfectFor?: string[]` fields on `Product`; narrow `ProductCategory` to `"tracks" | "features" | "diffusers" | "gift-sets"`.
- `src/components/layout/Header.tsx` — rename menu items, drop Genres.
- `src/components/layout/Footer.tsx` — same.
- `src/routes/index.tsx` — remove Genres section, retitle Tracks → Signature, Features → Boutique.
- `src/routes/products.$slug.tsx` — render `profile` chips and `perfectFor` checklist when present; show "Name coming soon" state for Boutique.
- `src/routes/collections.tracks.tsx` — retitle to "Signature".
- `src/routes/collections.features.tsx` — retitle to "Boutique Collection", add collaborator credit block.
- `src/routes/collections.diffusers.tsx` — refresh copy for the 4-unit lineup.
- `src/routes/samples.tsx` — rename Track Sampler references.

**Files deleted**
- `src/routes/collections.genres.tsx`

**Slug redirects**: not adding programmatic redirects; the old `/products/track-i` etc. slugs simply 404 via the existing notFoundComponent. The site isn't published under real traffic yet.
