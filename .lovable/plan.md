# Navigation overhaul

Make the site easier to understand and traverse by tightening the nav structure, adding location cues, and removing competing/dead links.

## 1. Top nav: dropdown grouped by space

Edit `src/components/layout/Header.tsx`.

- Replace flat 5-item nav with: **Shop ▾ · Scents · The Ritual ▾ · Journal**
- "Shop" dropdown items:
  - All diffusers → `/collections/diffusers`
  - Personal (J-D116, J326) → `/collections/diffusers` with anchor or filter
  - Residential (J316, J-H333L) → same
  - Commercial (SJ300F, SJ5000) → same
  - Gift sets → `/collections/gift-sets`
- "The Ritual" dropdown items:
  - Our story → `/story`
  - Scent quiz → `/scent-quiz`
  - Trade & stockists → `/trade`
- Dropdown opens on hover (desktop) with a subtle fade, closes on mouseleave and route change.
- Keep wordmark center-aligned on mobile, left on desktop.

## 2. Breadcrumbs

New component `src/components/layout/Breadcrumbs.tsx`:
- Renders `Home / Collection / Product` style trail.
- Last segment styled in champagne, non-link.
- Uses `<Link>` + `Route.useParams()` / location.

Mount it at the top of:
- `src/components/collection/CollectionPage.tsx` (above the eyebrow)
- `src/routes/products.$slug.tsx` (above the product header)

## 3. Mobile menu: grouped + active state

In `Header.tsx` mobile drawer:
- Group items under section headings (Shop / Scents / Ritual / Journal) matching desktop.
- Add active styling using `activeProps` on each `<Link>`.
- Add Account, Cart, Search rows at the bottom so utility actions are reachable.

## 4. Product prev/next strip

In `src/routes/products.$slug.tsx`, add a thin bar above `<Footer />`:
- Compute prev/next from `products.filter(p => p.category === current.category)` ordered by array index.
- Layout: `← {prevName}   |   {current shortLabel}   |   {nextName} →`
- Each side links to `/products/$slug`. Hidden if only one product in the category.

## 5. Homepage CTA simplification

In `src/routes/index.tsx`:
- Hero: keep "Shop diffusers" as the only primary button; demote "Find your system" to a small text link below.
- Remove section 8 (the dark "Quiz teaser" band) — the quiz is already linked from hero, header, and footer.

## 6. Footer cleanup

In `src/components/layout/Footer.tsx`:
- Remove the "Care" column entirely (all four links currently point to `/journal` — broken trust).
- Keep Shop / Trade / About columns; rebalance grid to 3 columns instead of 4.

## Technical notes

- No new routes; only Link refinements and one new component.
- Dropdown is pure React state — no extra deps.
- Breadcrumb labels derive from the route params and a small label map in the component.
- All styling uses existing tokens (`bone`, `ink`, `champagne`, `noir`) — no new CSS variables.

## Out of scope

- Building real Shipping/Returns/Contact/FAQ pages (footer column removed instead).
- Wiring the search icon to an overlay.
- Filtering the diffusers collection page by space (Shop dropdown links go to the unfiltered collection for now).
