
# AIRONÉ rebrand — Music · Atmosphere · Luxury scenting

Restructure the site around three fragrance lines, replace the diffuser-centric nav and homepage with a cinematic, music-driven editorial experience. The existing hardware diffusers are retained but demoted to a sub-section under "The System," so the front of the brand becomes scent, not equipment.

## 1. Data model — `src/lib/mock-data.ts`

Replace `ProductCategory` with the new taxonomy:

```text
type ProductCategory = "tracks" | "genres" | "features" | "diffusers" | "gift-sets"
type ProductLine = "collection" | "essentials" | "features"
```

Add a `line` field to `Product` plus an optional `trackNumber` (I–IV) and `genre` label. Rebuild the product list:

- **Collection / TRACKS** (4 products): TRACK I, TRACK II, TRACK III, TRACK IV — each with a cinematic one-line mood + a hidden composition (top/heart/base). Premium price tier ($240–$320).
- **Essentials / GENRES** (6 products): HOUSE, LOFI, SOUL, NOIR, AMBIENT, VINYL — each tied to a room mood (HOUSE = energetic kitchen/entry, LOFI = bedroom calm, etc.). Mid tier ($120–$180).
- **Features** (4 products): Rouge Royale, White Tea, Capri Sunrise, Luxury Hotel — collaborator badge, original names. Tier varies ($95–$220).
- **Diffusers** kept as hardware: J-D116, J326, J316, J-H333L, SJ300F, SJ5000 (unchanged).
- **Gift Sets**: keep The Discovery Set, retitle around "Track Sampler".

Remove the legacy single-product "scents" and "home-body" categories and any products that don't fit the new lines (Vetiver Quiet, Linen Light, Ember Oil, Stone Hand Cream, Jasmine Hour are absorbed into / replaced by TRACKS and GENRES entries).

## 2. Routing — `src/routes/`

New routes (delete obsolete `collections.scents.tsx` and `collections.home-body.tsx`):

```text
/collections/tracks         → AIRONÉ COLLECTION — TRACKS
/collections/genres         → AIRONÉ ESSENTIALS — GENRES
/collections/features       → AIRONÉ FEATURES
/collections/diffusers      (kept, retitled "The System")
/collections/gift-sets      (kept)
/collections                (kept — "All collections" overview)
```

Each new collection route uses the existing `CollectionPage` component with line-specific eyebrow, title, subtitle, and filtered products. Product slugs use line prefix: `/products/track-i`, `/products/genre-house`, `/products/feature-rouge-royale`.

## 3. Header — `src/components/layout/Header.tsx`

Rebuild the `NAV` array:

```text
SHOP ▾
  COLLECTION / Tracks       → /collections/tracks   (sub: Track I–IV)
  ESSENTIALS / Genres       → /collections/genres   (sub: House · Lofi · Soul · Noir · Ambient · Vinyl)
  FEATURES                  → /collections/features (sub: Curated releases)
  THE SYSTEM / Diffusers    → /collections/diffusers (sub: Personal · Residential · Commercial)
  GIFT SETS                 → /collections/gift-sets
THE RITUAL ▾               (unchanged: story, quiz, trade)
JOURNAL
```

Drop the standalone "Scents" link (replaced by the three lines above).

## 4. Homepage — `src/routes/index.tsx`

Replace the diffuser-led hero with a music-led editorial flow:

1. **Hero**: full-bleed moody visual, oversized wordmark, tagline *"Music for the air."* Primary CTA → `/collections/tracks`, secondary text link → `/collections/genres`.
2. **Three lines block**: three tall cards (Collection / Essentials / Features) with the three suggested subtitles, each linking to its collection.
3. **TRACKS feature strip**: the four tracks displayed as a vinyl-side editorial row (Track I–IV with mood line).
4. **GENRES grid**: six small mood tiles (House, Lofi, Soul, Noir, Ambient, Vinyl) with one-word atmosphere.
5. **FEATURES carousel/row**: 4 collaborator products with "Featured release" eyebrow.
6. **The System** (demoted): single horizontal band linking to diffusers — "The hardware behind the atmosphere."
7. **Ritual / journal teaser + footer** as today.

Remove the existing 6-tile diffuser lineup, "Find your system" duplicate CTA, and quiz teaser (already removed).

## 5. Footer — `src/components/layout/Footer.tsx`

Rework Shop column to the new lines: Tracks · Genres · Features · The System · Gift Sets.

## 6. Visual tone

Existing tokens (`bone`, `ink`, `champagne`, `noir`) already support a moody editorial direction — no new color tokens required. Add subtle additions in `src/styles.css`:
- A new `--gradient-noir` (deep ink → near-black) for the TRACKS hero band.
- A vinyl-grain SVG noise overlay utility class for Collection sections.

Typography stays as-is (display serif + clean sans) — already aligned with the brief.

## Technical notes

- Image assets: reuse existing scent/diffuser jpgs as placeholders mapped to the new products; flag in the closing message that proper TRACK/GENRE/FEATURE imagery can be generated in a follow-up turn.
- All copy lives in `mock-data.ts` and the route files — no backend changes.
- Breadcrumbs already auto-derive from the route, so they'll pick up the new collection labels via a small label map added to `Breadcrumbs.tsx`.
- No new dependencies.

## Out of scope (this pass)

- Generating bespoke imagery for each Track/Genre/Feature (placeholder reuse first).
- Audio snippets / looping ambient sound on the hero (can be a later iteration).
- Building real "Collaborators" landing pages for each Features partner.
- Reworking product detail page layout — it stays the same, only data changes.
