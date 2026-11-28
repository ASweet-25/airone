import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus, ChevronDown } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import {
  getProduct,
  products,
  getSystemsForSize,
  type Product,
  type ProductCategory,
} from "@/lib/mock-data";
import { useCart, BUNDLE_DISCOUNT } from "@/lib/cart-context";
import { PRE_ORDER_NOTE } from "@/lib/mock-data";
import { ProductGallery } from "@/components/product/ProductGallery";
import { SwipeRow } from "@/components/ui/SwipeRow";

const CATEGORY_META: Record<ProductCategory, { label: string; to: string }> = {
  tracks: { label: "Signature", to: "/collections/signature" },
  diffusers: { label: "The System", to: "/collections/diffusers" },
};

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }): Product => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.name} — AIRONÉ` },
            { name: "description", content: loaderData.description },
            { property: "og:title", content: `${loaderData.name} — AIRONÉ` },
            { property: "og:description", content: loaderData.description },
            { property: "og:type", content: "product" },
            { name: "twitter:card", content: "summary_large_image" },
          ],

        }
      : {},
  notFoundComponent: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <div className="mx-auto max-w-[1280px] px-6 py-40 text-center">
        <p className="eyebrow mb-6">Not Found</p>
        <h1 className="font-display text-ink" style={{ fontSize: 64 }}>This composition has drifted.</h1>
        <Link to="/collections" className="link-champagne text-ink mt-12 inline-block" style={{ fontSize: 13 }}>
          Browse the house →
        </Link>
      </div>
      <Footer />
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="bg-bone min-h-screen flex items-center justify-center">
      <p className="text-smoke">{error instanceof Error ? error.message : "Unable to load this product."}</p>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData() as Product;
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [scent, setScent] = useState<{ product: Product; size: { label: string; price: number } } | null>(null);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("notes");
  const finalPrice = size.price;


  const isSystem = product.category === "diffusers";

  // Pairings adapt to the selection: a fragrance size suggests the systems it feeds,
  // a system suggests every fragrance in the bottle size it takes.
  const pairs = isSystem ? [] : getSystemsForSize(size.label);
  const scentOptions = isSystem ? products.filter((p) => p.category === "tracks" && !p.hidden) : [];

  const cat = CATEGORY_META[product.category];
  const siblings = products.filter((p) => p.category === product.category && !p.hidden);
  const idx = siblings.findIndex((p) => p.slug === product.slug);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

  return (
    <div className="bg-bone min-h-screen">
      <Header />

      <Breadcrumbs
        items={[
          { label: cat.label, to: cat.to },
          { label: product.name },
        ]}
      />

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-12 lg:gap-20">
          <ProductGallery
            gallery={product.gallery}
            name={product.name}
            category={product.category}
            useImages={isSystem}
            slug={product.slug}
            notesShort={product.notesShort}
          />


          <div className="lg:sticky lg:top-28 lg:self-start space-y-8">
            <div>
              <p className="eyebrow mb-5">
                {product.tagline ?? product.type}
              </p>
              <h1 className="font-display text-ink leading-[1.02]" style={{ fontSize: "clamp(40px, 5vw, 56px)" }}>
                {product.name}
              </h1>
              {product.preOrder && (
                <p className="mt-4 inline-block px-3 py-1 border border-champagne text-champagne uppercase" style={{ fontSize: 10, letterSpacing: "0.22em" }}>
                  Sold out — available for pre-order
                </p>
              )}
              {product.comingSoon && (
                <p className="mt-4 inline-block px-3 py-1 border border-champagne text-champagne uppercase" style={{ fontSize: 10, letterSpacing: "0.22em" }}>
                  Name coming soon
                </p>
              )}
              <p className="text-smoke mt-4" style={{ fontSize: 14, lineHeight: 1.7 }}>
                {product.description}
              </p>
              {product.tankMl && (
                <p className="text-ink mt-3" style={{ fontSize: 13 }}>
                  Built-in scent tank: <span className="text-champagne">{product.tankMl} ml</span>
                </p>
              )}

              {product.profile && product.profile.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {product.profile.map((chip) => (
                    <span key={chip} className="px-3 py-1.5 bg-ivory border border-ash text-ink" style={{ fontSize: 11, letterSpacing: "0.08em" }}>
                      {chip}
                    </span>
                  ))}
                </div>
              )}
              {product.perfectFor && product.perfectFor.length > 0 && (
                <div className="mt-6">
                  <p className="eyebrow mb-3">Perfect For</p>
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-ink" style={{ fontSize: 13 }}>
                    {product.perfectFor.map((room) => (
                      <li key={room} className="flex items-start gap-2">
                        <span className="text-champagne leading-[1.4] shrink-0">✓</span>
                        {room}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="text-ink mt-6" style={{ fontSize: 18 }}>
                ${finalPrice.toFixed(2).replace(/\.00$/, "")}
              </p>
            </div>


            {/* Sizes / scent options */}
            {isSystem ? (
              <div className="border border-ash bg-ivory px-5 py-5">
                <p className="eyebrow mb-2">Add a Signature Scent</p>
                <p className="text-smoke mb-5" style={{ fontSize: 12, lineHeight: 1.7 }}>
                  Every system arrives with its refill container built in — the scent is fragrance oil you
                  pour straight into it. Add one with your system and take{" "}
                  <span className="text-champagne">$10 off</span> the refill, or take the system on its own.
                </p>


                <label className="eyebrow block mb-2" htmlFor="scent-select">
                  Scent
                </label>
                <div className="relative">
                  <select
                    id="scent-select"
                    value={scent?.product.slug ?? ""}
                    onChange={(e) => {
                      const frag = scentOptions.find((f) => f.slug === e.target.value);
                      if (!frag) return setScent(null);
                      const keep = frag.sizes.find((s) => s.label === scent?.size.label);
                      setScent({ product: frag, size: keep ?? frag.sizes[0] });
                    }}
                    className="w-full appearance-none border border-ash bg-bone px-4 py-3 pr-10 text-ink focus:border-ink focus:outline-none"
                    style={{ fontSize: 14 }}
                  >
                    <option value="">No scent — system only</option>
                    {scentOptions.map((frag) => (
                      <option key={frag.slug} value={frag.slug}>
                        {frag.name}
                        {frag.tagline ? ` — ${frag.tagline}` : ""}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.5}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink"
                    aria-hidden="true"
                  />
                </div>

                {scent && (
                  <div className="mt-5">
                    <p className="eyebrow mb-3">Scent Size</p>
                    <div className="space-y-2" role="radiogroup" aria-label="Scent size">

                      {scent.product.sizes.map((s) => {
                        const active = scent.size.label === s.label;
                        const net = Math.max(0, s.price - BUNDLE_DISCOUNT);
                        return (
                          <button
                            key={s.label}
                            role="radio"
                            aria-checked={active}
                            onClick={() => setScent({ product: scent.product, size: s })}
                            className={`flex w-full items-center justify-between gap-4 border px-4 py-3 text-left transition-colors ${
                              active ? "border-ink bg-bone" : "border-ash bg-bone hover:border-ink"
                            }`}
                            style={{ fontSize: 13 }}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                                  active ? "border-ink" : "border-ash"
                                }`}
                              >
                                {active && <span className="h-2 w-2 rounded-full bg-ink" />}
                              </span>
                              <span className="text-ink">{s.label}</span>
                            </span>
                            <span className="flex items-baseline gap-2">
                              <span className="text-smoke line-through" style={{ fontSize: 11 }}>
                                ${s.price}
                              </span>
                              <span className="text-champagne" style={{ fontSize: 13 }}>
                                ${net}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <p className="text-smoke mt-4" style={{ fontSize: 11, lineHeight: 1.7 }}>
                  {product.tankMl
                    ? `This system holds a ${product.tankMl} ml built-in scent tank. ` +
                      (product.tankMl >= 1000
                        ? "One 16 oz refill (473 ml) fills roughly half of it — two refills fill it completely."
                        : product.tankMl >= 400
                          ? "One 8 oz refill (237 ml) pours in with room to spare."
                          : "Pour in what it takes to fill — one 8 oz refill (237 ml) covers roughly two full tanks.")
                    : "The scent pours straight into the system's built-in container."}{" "}
                  The $10 saving is applied at checkout.
                </p>


              </div>

            ) : (
              <div>
                <p className="eyebrow mb-4">Scent Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => {
                    const active = s.label === size.label;
                    return (
                      <button
                        key={s.label}
                        onClick={() => setSize(s)}
                        className={`px-5 py-2.5 border transition-colors ${
                          active ? "bg-ink text-bone border-ink" : "bg-bone text-ink border-ash hover:border-ink"
                        }`}
                        style={{ fontSize: 13 }}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-smoke mt-4" style={{ fontSize: 12, lineHeight: 1.7 }}>
                  {size.label === "8 oz"
                    ? "Recommended for the Aironé Essential (400 ml tank) and Aironé Studio (120 ml tank) — one 8 oz refill is 237 ml."
                    : "Recommended for the Aironé Home and Aironé Estate (1,000 ml tank each). One 16 oz refill is 473 ml — roughly half a tank, so two refills fill it completely."}
                </p>

              </div>
            )}


            {/* Bulk savings */}
            <div className="border border-ash bg-ivory px-5 py-4">
              <p className="eyebrow mb-2">Buy more, save more</p>
              <p className="text-smoke" style={{ fontSize: 13, lineHeight: 1.7 }}>
                Order any 3 items or more and 15% comes off your entire purchase automatically at
                checkout. No code needed.
              </p>
            </div>

            {/* Quantity + ATC */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-ink" style={{ fontSize: 15 }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="hover:text-champagne">–</button>
                <span className="w-6 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="hover:text-champagne">+</button>
              </div>
            </div>
            <button
              onClick={() => {
                addItem(product, size.label, finalPrice, qty);
                if (scent) addItem(scent.product, scent.size.label, scent.size.price, qty);
              }}
              className="w-full h-14 bg-ink text-bone hover:bg-ember transition-colors uppercase"
              style={{ fontSize: 12, letterSpacing: "0.2em" }}
            >
              {product.preOrder ? "Pre-order" : "Add to bag"}{scent ? ` · $${(finalPrice + scent.size.price - BUNDLE_DISCOUNT) * qty}` : ""}
            </button>
            {product.preOrder && (
              <p className="text-champagne text-center" style={{ fontSize: 12, lineHeight: 1.7 }}>
                {PRE_ORDER_NOTE}
              </p>
            )}
            <p className="text-smoke text-center" style={{ fontSize: 12 }}>
              Free shipping over $150 · Returns within 30 days
            </p>

            {/* Accordions — fragrances only */}
            {!isSystem && (
              <div className="border-t border-ash">
                {[
                  { id: "notes", label: "Notes" },
                  { id: "sizing", label: "Which scent size?" },
                ].map((acc) => {
                  const open = openAccordion === acc.id;
                  return (
                    <div key={acc.id} className="border-b border-ash">
                      <button
                        onClick={() => setOpenAccordion(open ? null : acc.id)}
                        className="w-full flex items-center justify-between py-5 text-ink"
                        style={{ fontSize: 13, letterSpacing: "0.05em" }}
                      >
                        <span className="uppercase">{acc.label}</span>
                        <span className="text-champagne">
                          {open ? <Minus size={14} strokeWidth={1.5} /> : <Plus size={14} strokeWidth={1.5} />}
                        </span>
                      </button>
                      {open && (
                        <div className="pb-6 text-smoke" style={{ fontSize: 14, lineHeight: 1.7 }}>
                          {acc.id === "notes" ? (
                            <div className="space-y-3">
                              {(["top", "heart", "base"] as const).map((k) => (
                                <div key={k} className="flex gap-6">
                                  <span className="eyebrow w-16 pt-1">{k}</span>
                                  <span className="flex-1 border-l border-ash pl-6 text-ink">
                                    {product.notes[k].join(", ") || "—"}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <ul className="space-y-3">
                              {[
                                "The 8 oz refill is recommended for the Aironé Essential and Aironé Studio systems.",
                                "The 8 oz refill is not recommended for the larger Aironé Home and Aironé Estate systems.",
                                "One 16 oz refill fills approximately half of the Home or Estate built-in container.",
                                "Two 16 oz refills are needed to completely fill the built-in container.",
                              ].map((line) => (
                                <li key={line} className="flex items-start gap-3">
                                  <span className="text-champagne leading-[1.5] shrink-0">✓</span>
                                  <span className="text-ink">{line}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Inspiration — fragrances only, tuned to the scent */}
      {!isSystem && product.inspiration && (
        <section className="relative py-32 bg-noir text-bone overflow-hidden">
          <div className="absolute inset-0 opacity-70 pointer-events-none" style={{ background: product.inspiration.tint }} />
          <div className="relative flex items-center justify-center">
            <div className="text-center max-w-[680px] px-6">
              <p className="eyebrow mb-6" style={{ color: "var(--champagne-light)" }}>The Inspiration</p>
              <p className="font-display italic" style={{ fontSize: "clamp(28px, 3vw, 40px)", lineHeight: 1.3 }}>
                “{product.inspiration.line}”
              </p>
              <p className="mt-8 uppercase text-bone/60" style={{ fontSize: 11, letterSpacing: "0.22em" }}>
                {product.inspiration.caption}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Scent profile — fragrances only */}
      {!isSystem && (
        <section className="py-24 lg:py-32 bg-ivory">
          <div className="mx-auto max-w-[840px] px-6 lg:px-10">
            <p className="eyebrow mb-10 text-center">Scent Profile</p>
            <div className="space-y-8">
              {(["top", "heart", "base"] as const).map((tier) => {
                const dots = product.intensity;
                return (
                  <div key={tier} className="grid grid-cols-[80px_1fr_auto] items-center gap-6 border-b border-ash pb-6">
                    <span className="eyebrow">{tier}</span>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={`w-2 h-2 rounded-full ${n <= dots ? "bg-champagne" : "bg-ash"}`}
                        />
                      ))}
                    </div>
                    <span className="text-ink" style={{ fontSize: 14 }}>
                      {product.notes[tier].join(", ") || "—"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Pairs with — adapts to selection */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-10">
            <p className="eyebrow">Pairs With</p>
            <p className="text-smoke mt-3" style={{ fontSize: 14 }}>
              {isSystem
                ? "Every Aironé scent, in 8 oz or 16 oz — pour it into the system's built-in container and take $10 off each refill."
                : `Systems whose built-in container is sized for the ${size.label} refill you selected.`}

            </p>
          </div>
          {isSystem ? (
            <SwipeRow columns={4}>
              {scentOptions.map((f) => (
                <div key={f.slug}>
                  <ProductCard product={f} />
                  <p className="mt-2 text-smoke" style={{ fontSize: 12, letterSpacing: "0.06em" }}>
                    {f.sizes
                      .map((s) => `${s.label} $${Math.max(0, s.price - BUNDLE_DISCOUNT)}`)
                      .join(" · ")}
                  </p>
                </div>
              ))}
            </SwipeRow>
          ) : (
            <SwipeRow columns={3}>
              {pairs.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </SwipeRow>
          )}

        </div>
      </section>

      {(prev || next) && (
        <section className="border-t border-ash bg-bone">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10 py-6 grid grid-cols-3 items-center gap-4">
            <div className="text-left">
              {prev ? (
                <Link
                  to="/products/$slug"
                  params={{ slug: prev.slug }}
                  className="group inline-flex items-center gap-3 text-ink hover:text-champagne transition-colors"
                >
                  <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
                  <span className="flex flex-col">
                    <span className="uppercase text-smoke" style={{ fontSize: 10, letterSpacing: "0.2em" }}>Previous</span>
                    <span style={{ fontSize: 13 }}>{prev.name}</span>
                  </span>
                </Link>
              ) : null}
            </div>
            <div className="text-center">
              <Link
                to={cat.to}
                className="link-champagne text-ink uppercase"
                style={{ fontSize: 11, letterSpacing: "0.2em" }}
              >
                All {cat.label}
              </Link>
            </div>
            <div className="text-right">
              {next ? (
                <Link
                  to="/products/$slug"
                  params={{ slug: next.slug }}
                  className="group inline-flex items-center gap-3 text-ink hover:text-champagne transition-colors"
                >
                  <span className="flex flex-col text-right">
                    <span className="uppercase text-smoke" style={{ fontSize: 10, letterSpacing: "0.2em" }}>Next</span>
                    <span style={{ fontSize: 13 }}>{next.name}</span>
                  </span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              ) : null}
            </div>
          </div>
        </section>
      )}

      {/* Sticky mobile add-to-bag */}
      <div
        className="fixed inset-x-0 z-30 border-t border-ash bg-bone/95 px-4 py-3 backdrop-blur-md lg:hidden"
        style={{ bottom: "calc(64px + env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-ink" style={{ fontSize: 13 }}>{product.name}</p>
            <p className="text-smoke" style={{ fontSize: 12 }}>
              {size.label} · ${finalPrice.toFixed(2).replace(/\.00$/, "")}
            </p>
          </div>
          <button
            onClick={() => addItem(product, size.label, finalPrice, qty)}
            className="h-12 shrink-0 bg-ink px-6 uppercase text-bone transition-colors hover:bg-ember"
            style={{ fontSize: 11, letterSpacing: "0.2em" }}
          >
            {product.preOrder ? "Pre-order" : "Add to bag"}
          </button>
        </div>
      </div>

      <div className="pb-24 lg:pb-0" />
      <Footer />

    </div>
  );
}
