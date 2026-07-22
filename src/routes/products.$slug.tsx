import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { getProduct, products, type Product, type ProductCategory } from "@/lib/mock-data";
import { useCart } from "@/lib/cart-context";
import { IconPlaceholder } from "@/components/product/IconPlaceholder";

const CATEGORY_META: Record<ProductCategory, { label: string; to: string }> = {
  tracks: { label: "Signature", to: "/collections/signature" },
  features: { label: "Boutique Collection", to: "/collections/boutique" },
  diffusers: { label: "The System", to: "/collections/diffusers" },
  "gift-sets": { label: "Gift Sets", to: "/collections/gift-sets" },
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
      <p className="text-smoke">{error.message}</p>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData() as Product;
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [subscribe, setSubscribe] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("notes");
  const finalPrice = subscribe ? size.price * 0.85 : size.price;
  const pairs = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  const cat = CATEGORY_META[product.category];
  const siblings = products.filter((p) => p.category === product.category);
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
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid lg:grid-cols-[60%_40%] gap-12 lg:gap-20">
          <div className="space-y-3">
            {product.gallery.map((src, i) => (
              <div
                key={i}
                className="aspect-[4/5] bg-ivory overflow-hidden flex items-center justify-center p-[8%] relative"
                style={{ background: "radial-gradient(ellipse at 50% 60%, var(--ivory) 0%, var(--bone) 100%)" }}
              >
                {product.category === "diffusers" || src?.startsWith("/__l5e/") ? (
                  <img src={src} alt={product.name} loading={i === 0 ? "eager" : "lazy"} className="w-full h-full object-contain" />
                ) : (
                  <IconPlaceholder kind={product.category} size={120} />
                )}
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start space-y-8">
            <div>
              <p className="eyebrow mb-5">
                {product.tagline ?? product.family.join(" · ")}
              </p>
              <h1 className="font-display text-ink leading-[1.02]" style={{ fontSize: "clamp(40px, 5vw, 56px)" }}>
                {product.name}
              </h1>
              {product.comingSoon && (
                <p className="mt-4 inline-block px-3 py-1 border border-champagne text-champagne uppercase" style={{ fontSize: 10, letterSpacing: "0.22em" }}>
                  Name coming soon
                </p>
              )}
              {product.collaborator && (
                <p className="text-smoke mt-4 uppercase" style={{ fontSize: 11, letterSpacing: "0.18em" }}>
                  In collaboration with {product.collaborator}
                </p>
              )}
              {product.modelCode && (
                <p className="text-smoke mt-3" style={{ fontSize: 12, letterSpacing: "0.06em" }}>
                  Model: {product.modelCode}
                </p>
              )}
              <p className="text-smoke mt-4" style={{ fontSize: 14, lineHeight: 1.7 }}>
                {product.description}
              </p>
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
                      <li key={room} className="flex items-center gap-2">
                        <span className="text-champagne">✓</span>
                        {room}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="text-ink mt-6" style={{ fontSize: 18 }}>
                ${finalPrice.toFixed(0)}
              </p>
            </div>


            {/* Sizes */}
            <div>
              <p className="eyebrow mb-4">Size</p>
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
            </div>

            {/* Subscribe — not available for diffusers/systems */}
            {product.category !== "diffusers" && (
              <div className="border border-ash">
                {[
                  { id: "once", label: "One-time purchase", sub: `$${size.price}` },
                  { id: "sub", label: "Subscribe & save 15%", sub: "every 6 weeks" },
                ].map((opt, i) => {
                  const active = (opt.id === "sub") === subscribe;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-4 px-5 py-4 cursor-pointer ${i === 0 ? "border-b border-ash" : ""}`}
                    >
                      <input
                        type="radio"
                        checked={active}
                        onChange={() => setSubscribe(opt.id === "sub")}
                        className="hidden"
                      />
                      <span
                        className={`w-3.5 h-3.5 rounded-full border ${active ? "bg-champagne border-champagne" : "border-ink/40"}`}
                      />
                      <div className="flex-1 flex justify-between items-baseline">
                        <span className="text-ink" style={{ fontSize: 14 }}>{opt.label}</span>
                        <span className="text-smoke" style={{ fontSize: 12 }}>{opt.sub}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}

            {/* Quantity + ATC */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-ink" style={{ fontSize: 15 }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="hover:text-champagne">–</button>
                <span className="w-6 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="hover:text-champagne">+</button>
              </div>
            </div>
            <button
              onClick={() => addItem(product, size.label, finalPrice, qty)}
              className="w-full h-14 bg-ink text-bone hover:bg-ember transition-colors uppercase"
              style={{ fontSize: 12, letterSpacing: "0.2em" }}
            >
              Add to bag
            </button>
            <p className="text-smoke text-center" style={{ fontSize: 12 }}>
              Free shipping over $150 · Returns within 30 days
            </p>

            {/* Accordions */}
            <div className="border-t border-ash">
              {[
                { id: "notes", label: "Notes" },
                { id: "ingredients", label: "Ingredients" },
                { id: "use", label: "How to Use" },
                { id: "shipping", label: "Shipping & Returns" },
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
                        ) : acc.id === "ingredients" ? (
                          "Plant-derived alcohol, fragrance composition, water. No phthalates, parabens, or animal-derived ingredients."
                        ) : acc.id === "use" ? (
                          "Apply to pulse points or unstoppered in a still room. Avoid direct sunlight."
                        ) : (
                          "Shipped within 2 business days. Returns accepted unopened within 30 days."
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Inspiration */}
      <section className="relative py-32 bg-noir text-bone overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, var(--champagne), transparent 70%)" }} />
        <div className="relative flex items-center justify-center">
          <div className="text-center max-w-[640px] px-6">
            <p className="eyebrow mb-6" style={{ color: "var(--champagne-light)" }}>The Inspiration</p>
            <p className="font-display italic" style={{ fontSize: "clamp(28px, 3vw, 40px)", lineHeight: 1.3 }}>
              "An empty room after rain. The smell that stays."
            </p>
          </div>
        </div>
      </section>

      {/* Scent profile */}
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

      {/* Pairs with */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <p className="eyebrow mb-10">Pairs With</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {pairs.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 lg:py-32 bg-ivory">
        <div className="mx-auto max-w-[840px] px-6 lg:px-10">
          <div className="flex items-center justify-between mb-12">
            <p className="eyebrow">Reviews</p>
            <span className="text-smoke" style={{ fontSize: 13 }}>★★★★★ 4.8 · 286 reviews</span>
          </div>
          <div className="space-y-12">
            {[
              { q: "It does not announce itself. It simply changes the air.", n: "Annika R. · verified" },
              { q: "I have worn three drops of this every day for a month.", n: "Theo M. · verified" },
            ].map((r) => (
              <figure key={r.n}>
                <blockquote className="font-display italic text-ink" style={{ fontSize: 28, lineHeight: 1.3 }}>
                  "{r.q}"
                </blockquote>
                <figcaption className="mt-5 text-smoke" style={{ fontSize: 12, letterSpacing: "0.1em" }}>
                  — {r.n}
                </figcaption>
              </figure>
            ))}
          </div>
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

      <Footer />
    </div>
  );
}
