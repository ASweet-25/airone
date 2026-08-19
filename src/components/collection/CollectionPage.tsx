import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { SPACE_TAGS, type Product } from "@/lib/mock-data";
import { useMemo, useState } from "react";

const FAMILIES = ["Citrus", "Woody", "Floral", "Green", "Oriental", "Gourmand"] as const;

export function CollectionPage({
  eyebrow,
  title,
  description,
  products,
  breadcrumbLabel,
  filterBy = "family",
}: {
  eyebrow: string;
  title: string;
  description: string;
  products: Product[];
  breadcrumbLabel?: string;
  filterBy?: "family" | "space";
}) {
  const bySpace = filterBy === "space";
  const facetLabel = bySpace ? "Best Used In" : "Scent Family";
  const facetOptions: readonly string[] = bySpace ? SPACE_TAGS : FAMILIES;
  const [activeFamilies, setActiveFamilies] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState("new");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter((p) => !p.hidden);
    if (activeFamilies.size > 0) {
      list = list.filter((p) =>
        (bySpace ? (p.spaces ?? []) : p.family).some((f) => activeFamilies.has(f)),
      );
    }
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, activeFamilies, sort, bySpace]);

  const toggle = (f: string) => {
    setActiveFamilies((prev) => {
      const next = new Set(prev);
      if (next.has(f)) next.delete(f);
      else next.add(f);
      return next;
    });
  };

  return (
    <div className="bg-bone min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: breadcrumbLabel ?? title.replace(/\.$/, "") }]} />
      <EditorialHeader eyebrow={eyebrow} title={title} description={description} />

      {/* Mobile: sticky, swipeable facet chips */}
      <div className="sticky top-16 z-30 border-b border-ash bg-bone/95 backdrop-blur-md lg:hidden">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-6 py-3">
          <button
            onClick={() => setActiveFamilies(new Set())}
            className={`shrink-0 rounded-full border px-4 py-2 uppercase transition-colors ${
              activeFamilies.size === 0
                ? "border-champagne bg-champagne text-bone"
                : "border-ash text-smoke"
            }`}
            style={{ fontSize: 10, letterSpacing: "0.16em" }}
          >
            All
          </button>
          {facetOptions.map((f) => {
            const on = activeFamilies.has(f);
            return (
              <button
                key={f}
                onClick={() => toggle(f)}
                className={`shrink-0 rounded-full border px-4 py-2 uppercase transition-colors ${
                  on ? "border-champagne bg-champagne text-bone" : "border-ash text-smoke"
                }`}
                style={{ fontSize: 10, letterSpacing: "0.16em" }}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <section className="py-10 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid lg:grid-cols-[220px_1fr] gap-8 lg:gap-16">
          <aside className="hidden space-y-10 lg:block">
            <div>
              <p className="eyebrow mb-5">{facetLabel}</p>
              <ul className="space-y-3">
                {facetOptions.map((f) => {
                  const on = activeFamilies.has(f);
                  return (
                    <li key={f}>
                      <button
                        onClick={() => toggle(f)}
                        className="flex items-center gap-3 text-left w-full group"
                        style={{ fontSize: 13 }}
                      >
                        <span
                          className={`w-3 h-3 shrink-0 border ${on ? "bg-champagne border-champagne" : "border-ink/40"}`}
                        />
                        <span className={on ? "text-ink" : "text-smoke group-hover:text-ink"}>{f}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="border-t border-ash pt-8">
              <p className="eyebrow mb-5">Price</p>
              <ul className="space-y-3 text-smoke" style={{ fontSize: 13 }}>
                {["Under $100", "$100 – $200", "$200 – $400", "$400+"].map((r) => (
                  <li key={r} className="hover:text-ink cursor-pointer">{r}</li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex items-center justify-between gap-4 mb-6 lg:mb-10 border-b border-ash pb-4 lg:pb-5">
              <p className="text-smoke shrink-0" style={{ fontSize: 12 }}>
                {filtered.length} {filtered.length === 1 ? "product" : "products"}
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent text-ink uppercase border-none outline-none cursor-pointer max-w-[60%] truncate text-right"
                style={{ fontSize: 11, letterSpacing: "0.18em" }}
              >
                <option value="new">New</option>
                <option value="low">Price low — high</option>
                <option value="high">Price high — low</option>
                <option value="loved">Best loved</option>
              </select>
            </div>


            {filtered.length === 0 ? (
              <p className="text-smoke py-20 text-center">Nothing matches that filter.</p>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {filtered.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>


      <Footer />
    </div>
  );
}
