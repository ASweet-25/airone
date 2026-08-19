import { Link, useLocation } from "@tanstack/react-router";
import { Home, Sparkles, LayoutGrid, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

/** Persistent thumb-reach navigation on mobile only. */
export function MobileTabBar() {
  const { count, open } = useCart();
  const { pathname } = useLocation();

  const tabs = [
    { label: "Home", to: "/", icon: Home, match: (p: string) => p === "/" },
    { label: "Shop", to: "/collections", icon: LayoutGrid, match: (p: string) => p.startsWith("/collections") || p.startsWith("/products") },
    { label: "Quiz", to: "/scent-quiz", icon: Sparkles, match: (p: string) => p.startsWith("/scent-quiz") },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-ash bg-bone/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Quick navigation"
    >
      <div className="grid grid-cols-4">
        {tabs.map((t) => {
          const active = t.match(pathname);
          const Icon = t.icon;
          return (
            <Link
              key={t.label}
              to={t.to}
              className={cn(
                "relative flex flex-col items-center gap-1 py-3 transition-colors",
                active ? "text-champagne" : "text-smoke",
              )}
            >
              {active && <span className="absolute inset-x-6 top-0 h-px bg-champagne" />}
              <Icon size={18} strokeWidth={1.25} />
              <span style={{ fontSize: 9, letterSpacing: "0.18em" }} className="uppercase">
                {t.label}
              </span>
            </Link>

          );
        })}
        <button
          onClick={open}
          className="relative flex flex-col items-center gap-1 py-3 text-smoke"
          aria-label="Open cart"
        >
          <span className="relative">
            <ShoppingBag size={18} strokeWidth={1.25} />
            {count > 0 && (
              <span
                className="absolute -right-2.5 -top-2 flex h-4 w-4 items-center justify-center bg-champagne text-bone"
                style={{ fontSize: 9 }}
              >
                {count}
              </span>
            )}
          </span>
          <span style={{ fontSize: 9, letterSpacing: "0.18em" }} className="uppercase">
            Bag
          </span>
        </button>
      </div>
    </nav>
  );
}
