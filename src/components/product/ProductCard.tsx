import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/mock-data";
import { IconPlaceholder } from "@/components/product/IconPlaceholder";
import { ScentBackdrop } from "@/components/product/ScentBackdrop";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group block bg-ivory relative transition-all duration-500 hover:shadow-elevated"
    >
      <div className="product-frame aspect-square overflow-hidden flex items-center justify-center p-[4%] relative">
        {product.category === "tracks" && <ScentBackdrop slug={product.slug} notesShort={product.notesShort} />}
        {product.preOrder && (
          <span className="absolute left-3 top-3 z-10 border border-champagne bg-ivory/80 px-2 py-1 uppercase text-champagne backdrop-blur-sm" style={{ fontSize: 9, letterSpacing: "0.2em" }}>
            Pre-order
          </span>
        )}
        {product.category !== "tracks" && <div className="absolute inset-x-8 bottom-6 h-2 rounded-full opacity-30 blur-md transition-opacity duration-500 group-hover:opacity-60" style={{ background: "var(--gradient-gold)" }} />}
        {product.category === "diffusers" || product.image?.startsWith("/__l5e/") ? (
          <img src={product.image} alt={product.name} loading="lazy" className={`w-full h-full object-contain transition-transform duration-[700ms] ease-out group-hover:scale-[1.05] ${product.category === "tracks" ? "scent-bottle" : ""}`} />
        ) : (
          <IconPlaceholder kind={product.category} size={96} className="!bg-transparent transition-transform duration-[700ms] ease-out group-hover:scale-[1.05]" />
        )}
      </div>
      <div className="px-4 sm:px-5 pb-6 pt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <h3
            className="font-display text-xl sm:text-2xl text-ink leading-tight inline-block"
            style={{
              backgroundImage: "linear-gradient(var(--champagne), var(--champagne))",
              backgroundSize: "0% 1px",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "0 100%",
              transition: "background-size 400ms ease-out",
            }}
          >
            <span className="group-hover:[background-size:100%_1px]">{product.name}</span>
          </h3>
          <p className="text-smoke mt-1 line-clamp-2" style={{ fontSize: 12 }}>
            {product.notesShort}
          </p>
        </div>
        <p className="text-ink sm:mt-1 whitespace-nowrap" style={{ fontSize: 14 }}>
          ${product.price}
        </p>
      </div>

    </Link>
  );
}
