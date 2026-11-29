# AIRONÉ 

Build AIRONÉ — a modern luxury scent e-commerce site. Reference aesthetic: byredo.com (editorial restraint), with the catalog breadth of thomasblonde.com and the conversion mechanics of aroma360.com. Treat this like a digital flagship for a luxury fragrance house, NOT a Shopify dropshipper.

references :
https://www.byredo.com/us_en
https://thomasblonde.com/
https://aroma360.com/

TECH STACK

React + TypeScript + Tailwind + React Router + Framer Motion + Lucide icons. Set up a clean component structure under /components organized by feature: layout, product, collection, journal, quiz, account, cart. Use TanStack Query for data fetching. Mock all product data in /lib/mock-data.ts for now — we'll wire Supabase later.

DESIGN TOKENS (configure tailwind.config.ts with these exact values)

Colors:

- bone:      #F4EFE8  (primary background)

- ivory:     #FBF8F3  (alt section background)

- ink:       #1A1A1A  (body text, headings)

- smoke:     #6B645C  (secondary text, captions)

- ash:       #E5DED2  (dividers, card surfaces)

- champagne: #C8A876  (accent — hairline rules, hover, active states)

- ember:     #8B3A1F  (HIGH-INTENT only — primary checkout CTA, sale tags. Use sparingly.)

NO black. NO pure white. NO gradients. NO drop shadows beyond 0 1px 24px rgba(26,26,26,0.04). Border radius 0–2px max anywhere.

Typography (load via Google Fonts):

- Display: "Cormorant Garamond" — headings 32–140px, weight 400, letter-spacing -0.02em

- Body/UI: "Inter" — 14–17px, weight 400/500, tracking +0.01em on body

- Eyebrow: Inter, 11px, uppercase, letter-spacing 0.18em, smoke color, used as section labels

Hero display sizes 96–140px desktop, 56–72px mobile.

Spacing: 8px base unit. Section vertical padding 160px desktop / 96px mobile. Max content width 1280px but hero/editorial blocks may break out full-bleed.

INFORMATION ARCHITECTURE (build all routes, mock content for now)

- /                          Home

- /collections               All products (filterable PLP)

- /collections/diffusers     Diffusers PLP

- /collections/scents        Scents PLP (oils, candles, sprays, eau de parfum)

- /collections/home-body     Home & body PLP

- /collections/gift-sets     Gift sets PLP

- /products/:slug            Product detail page

- /scent-quiz                Find Your Scent quiz

- /journal                   Editorial blog index

- /journal/:slug             Article

- /story                     About/brand story

- /account                   Account dashboard (gated)

- /account/login             Auth

- /cart                      Cart drawer also opens from nav

- /trade                     B2B / wholesale inquiry

- /stockists                 Stockist locator (map placeholder)

- /samples                   Sample pack landing page

NAVIGATION

Top bar, transparent on hero, fades to bone on scroll. Layout:

- Left: AIRONÉ wordmark (Cormorant 24px, letter-spacing 0.3em)

- Center: Diffusers · Scents · Home & Body · Gift Sets · Journal

- Right: Search (icon), Account (icon), Cart (icon + count badge in champagne)

On hover of a primary nav item, a full-width mega menu drops down with three columns: subcategories left, featured product center, editorial image right. No hamburger on desktop (>1024px). Mobile gets a fullscreen overlay menu.

Below the main nav, a thin announcement bar in ash, Inter 11px tracked: "Complimentary shipping on orders over $150 · Sample pack $7" — no marquee scrolling.

HOMEPAGE SECTIONS (build in this order)

1. Hero — full viewport. Left half: editorial photo (use placeholder from unsplash collection of fragrance/interior). Right half: bone bg with Cormorant 120px headline "The art of subtle luxury." Sub in Inter 16px smoke max-width 360px: "Diffusers, oils, and candles for spaces that speak softly." Single text-link CTA with champagne underline: "Shop the collection →". No carousel. No autoplay video.

2. Eyebrow values strip — thin ash band, 3 values centered with champagne · separators: "Hand-poured fragrance · Crafted in small batches · Considered design."

3. Three-pillar grid — three large square tiles linking to /collections/diffusers, /collections/scents, /collections/home-body. Each tile 1:1 ratio, full-bleed image, eyebrow label top-left, Cormorant 48px category name bottom-left, hover state: image scales 1.03 over 600ms ease-out, champagne underline appears under category name.

4. Featured collection (4-up grid) — 4 hero products. Card structure: ivory tile, square product image at 80% of tile, Cormorant 24px name, Inter 13px smoke scent notes ("bergamot · vetiver · cedarwood"), Inter 14px price right-aligned. Hover: image scale 1.03, name underlines champagne. Whole card is the link to PDP. NO "Add to cart" button on the card. NO star ratings on the homepage.

5. Editorial split — "The Ritual" — left column: stacked 4:5 image of fragrance pour. Right column: 480px text block. Eyebrow "THE RITUAL". Cormorant 56px headline "Scent as architecture." Two short paragraphs Inter 16px line-height 1.7. Italic Cormorant 32px pull-quote separated by hairline champagne rules above and below.

6. Scent quiz teaser — full-width ivory band. Centered: eyebrow "FIND YOUR SCENT", Cormorant 64px "What does your space want to feel like?", Inter 15px sub. CTA text-link with arrow: "Take the quiz (90 seconds) →" linking to /scent-quiz.

7. Journal teaser — 3-column grid of 3 latest articles. Image 4:5, Inter 11px smoke date, Cormorant 24px title, no excerpt, no Read More button. Whole card is the link.

8. Newsletter band — bone bg. Centered: eyebrow "THE JOURNAL", Cormorant 48px "Letters on scent.", Inter 14px sub. Single underline-only email input "your email" with "Subscribe" text link to the right.

9. Footer — two rows. Top row: large AIRONÉ wordmark Cormorant 96px smoke left-aligned. Right side: 4 link columns (Shop, Care, Trade, About) — Inter 12px smoke headers, Inter 13px ink links, hover champagne. Bottom row: legal microtext, 16px Lucide social icons (Instagram, Pinterest, TikTok), currency switcher "USD $". Background ivory.

COLLECTION PAGE TEMPLATE (PLP)

- Editorial header: ivory band, eyebrow category label, Cormorant 80px collection name, Inter 16px smoke description max-width 480px, NO breadcrumbs.

- Filter rail (left desktop, drawer on mobile): Inter 13px tracked. Filters: Type, Scent Family (Citrus, Woody, Floral, Green, Oriental, Gourmand), Intensity (1–5), Price Range, Notes (multi-select chips). All filters use minimal styling — no boxes, just hairline dividers and check marks in champagne.

- Product grid: 3-up desktop, 2-up tablet, 1-up mobile. 32px gap. Same product card as homepage. Lazy load.

- Sort dropdown right-aligned: New, Price low-high, Price high-low, Best loved.

PRODUCT DETAIL PAGE (PDP)

Two-column 60/40 split. Left: gallery (4-image stack, sticky on scroll, no carousel arrows — just scroll). Right: sticky info panel.

Right panel structure:

- Eyebrow: scent family ("CITRUS · WOODY")

- Cormorant 56px product name

- Inter 14px smoke one-line description

- Inter 18px ink price

- Variant selector: minimalist chips for size (50ml · 100ml · 200ml), bone bg with hairline border, active state ink bg + bone text. NO dropdowns.

- Subscribe & Save toggle: hairline bordered card, two radio rows: "One-time purchase" / "Subscribe & save 15% (every 6 weeks)" — when subscribe selected, the radio fills champagne.

- Quantity stepper: minimal, no border, just – [1] +

- ADD TO CART button: full-width ink bg, bone text, Inter 13px tracked uppercase, no border-radius, 56px height. Hover: ember bg.

- Below button: small text-link "Free shipping over $150 · Returns within 30 days" in smoke.

- Accordion sections (hairline dividers, +/- in champagne): Notes (top/heart/base with vertical hairline structure), Ingredients, How to Use, Shipping & Returns.

- Below accordions: editorial pull-quote and "The Inspiration" image block (full-width below the fold).

PDP BELOW-THE-FOLD

- Scent profile visualization: 3 horizontal bars (Top / Heart / Base) showing intensity dots from 1–5, each note labeled.

- "Pairs with" — 3 product card carousel of complementary products (e.g., diffuser + matching oil + matching candle).

- Reviews section: editorial layout, NO stars on the homepage but here include Inter 13px star count + count, then 2-3 featured reviews as Cormorant pull-quotes.

CART (drawer, slides from right)

Width 480px. Bone bg. Hairline dividers between line items. Each line item: 80px square image left, name + variant + price + quantity stepper right. Subtotal in Cormorant 32px. CTA "Checkout" button = ink bg, bone text, full width. Above CTA: progress bar to free shipping threshold ("$28 away from complimentary shipping") with thin champagne fill.

MICRO-INTERACTIONS (Framer Motion)

- Page transitions: cross-fade 400ms. No slide.

- Scroll reveals: opacity 0→1, translateY 16→0, 600ms cubic-bezier(0.16, 1, 0.3, 1). Stagger child elements 80ms.

- Hover states: 300ms ease-out.

- No parallax. No custom cursor. No marquee scrollers.

DON'TS

- No rounded-2xl cards anywhere — edges are crisp.

- No hero carousels or auto-rotating banners.

- No "FREE SHIPPING!" announcement bars in caps with exclamation marks.

- No sticky add-to-cart buttons on PDP — let the right rail be sticky instead.

- No customer review carousels with 5 stars on the homepage.

- No Instagram feed widgets in the footer.

- No badges/stickers on product cards (no "BEST SELLER" or "SALE!" stickers — use a small champagne dot indicator if needed).

- No emojis anywhere.

- No Tailwind default colors — use only the design tokens above.

DELIVERABLE FOR THIS PHASE

A working multi-page React app with: design system implemented, navigation, homepage with all 9 sections, /collections/diffusers · /collections/scents · /collections/home-body PLPs (with mock products), one fully built PDP template (e.g., /products/airone-vetiver-50), cart drawer, footer. All other routes can be placeholder pages with the editorial header pattern.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://airone.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/cb1bda30-965b-4438-9860-4826dd5ec3e0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
