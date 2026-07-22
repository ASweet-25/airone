import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/mock-data";
import { IconPlaceholder } from "@/components/product/IconPlaceholder";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group block bg-ivory relative transition-all duration-500 hover:shadow-elevated"
    >
      <div className="aspect-square overflow-hidden flex items-center justify-center p-[10%] relative" style={{ background: "radial-gradient(ellipse at 50% 60%, var(--ivory) 0%, var(--bone) 100%)" }}>
        <div className="absolute inset-x-8 bottom-6 h-2 rounded-full opacity-30 blur-md transition-opacity duration-500 group-hover:opacity-60" style={{ background: "var(--gradient-gold)" }} />
        {product.category === "diffusers" || product.image?.startsWith("/__l5e/") ? (
          <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-contain transition-transform duration-[700ms] ease-out group-hover:scale-[1.05]" />
        ) : (
          <IconPlaceholder kind={product.category} size={72} className="!bg-transparent transition-transform duration-[700ms] ease-out group-hover:scale-[1.05]" />
        )}
      </div>
      <div className="px-5 pb-6 pt-3 flex items-start justify-between gap-4">
        <div>
          <h3
            className="font-display text-2xl text-ink leading-tight inline-block"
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
          <p className="text-smoke mt-1" style={{ fontSize: 13 }}>
            {product.notesShort}
          </p>
        </div>
        <p className="text-ink mt-1 whitespace-nowrap" style={{ fontSize: 14 }}>
          ${product.price}
        </p>
      </div>
    </Link>
  );
}
