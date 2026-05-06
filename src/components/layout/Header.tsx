import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, User, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Diffusers", to: "/collections/diffusers" },
  { label: "Scents", to: "/collections/scents" },
  { label: "Home & Body", to: "/collections/home-body" },
  { label: "Gift Sets", to: "/collections/gift-sets" },
  { label: "Journal", to: "/journal" },
];

export function Header({ transparentOnTop = false }: { transparentOnTop?: boolean }) {
  const [scrolled, setScrolled] = useState(!transparentOnTop);
  const { count, open } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!transparentOnTop) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentOnTop]);

  return (
    <>
      <div className="bg-ash">
        <div className="mx-auto max-w-[1280px] px-6 py-2 text-center" style={{ fontSize: 11, letterSpacing: "0.18em" }}>
          <span className="text-ink/80 uppercase">
            Complimentary shipping on orders over $150 <span className="text-champagne mx-2">·</span> Sample pack $7
          </span>
        </div>
      </div>
      <header
        className={cn(
          "sticky top-0 z-40 transition-colors duration-500",
          scrolled ? "bg-bone" : "bg-transparent",
        )}
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 h-20 grid grid-cols-3 items-center">
          <div className="flex items-center justify-start">
            <button
              className="lg:hidden text-ink"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <span className="block w-5 h-px bg-ink mb-1.5" />
              <span className="block w-5 h-px bg-ink" />
            </button>
            <Link to="/" className="hidden lg:block wordmark text-ink" style={{ fontSize: 22 }}>
              AIRONÉ
            </Link>
          </div>
          <div className="flex lg:hidden items-center justify-center">
            <Link to="/" className="wordmark text-ink" style={{ fontSize: 18 }}>
              AIRONÉ
            </Link>
          </div>
          <nav className="hidden lg:flex items-center justify-center gap-10">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-ink hover:text-champagne transition-colors"
                style={{ fontSize: 13, letterSpacing: "0.05em" }}
                activeProps={{ style: { color: "var(--champagne)" } }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-5 text-ink">
            <button aria-label="Search" className="hover:text-champagne transition-colors">
              <Search size={18} strokeWidth={1.25} />
            </button>
            <Link to="/account/login" aria-label="Account" className="hover:text-champagne transition-colors">
              <User size={18} strokeWidth={1.25} />
            </Link>
            <button
              aria-label="Cart"
              onClick={open}
              className="relative hover:text-champagne transition-colors"
            >
              <ShoppingBag size={18} strokeWidth={1.25} />
              {count > 0 && (
                <span
                  className="absolute -top-2 -right-2 bg-champagne text-bone w-4 h-4 flex items-center justify-center"
                  style={{ fontSize: 10 }}
                >
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-bone p-8 lg:hidden">
          <div className="flex items-center justify-between mb-12">
            <Link to="/" onClick={() => setMobileOpen(false)} className="wordmark" style={{ fontSize: 20 }}>
              AIRONÉ
            </Link>
            <button onClick={() => setMobileOpen(false)} className="text-ink text-2xl leading-none">
              ×
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className="font-display text-4xl text-ink"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
