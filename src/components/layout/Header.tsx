import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Search, User, ShoppingBag, ChevronDown } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

type NavLeaf = { label: string; to: string; sub?: string };
type NavGroup = {
  label: string;
  to?: string;
  children?: NavLeaf[];
};

const NAV: NavGroup[] = [
  {
    label: "Shop",
    to: "/collections",
    children: [
      { label: "Signature", to: "/collections/signature", sub: "No. 1 – No. 4" },
      { label: "Boutique Collection", to: "/collections/boutique", sub: "with Aroma Country" },
      { label: "The System", to: "/collections/diffusers", sub: "Essential · Studio · Home · Estate" },
      { label: "Gift Sets", to: "/collections/gift-sets", sub: "Discovery & sampling" },
    ],
  },
  {
    label: "The Ritual",
    children: [
      { label: "Our story", to: "/story", sub: "The house" },
      { label: "Scent quiz", to: "/scent-quiz", sub: "Find your atmosphere" },
      { label: "Trade & stockists", to: "/trade", sub: "For professionals" },
    ],
  },
  { label: "Journal", to: "/journal" },
];

export function Header({ transparentOnTop = false }: { transparentOnTop?: boolean }) {
  const [scrolled, setScrolled] = useState(!transparentOnTop);
  const { count, open } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (!transparentOnTop) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentOnTop]);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  const enterMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const leaveMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  const isActiveTop = (item: NavGroup): boolean => {
    const p = location.pathname;
    if (item.to && p.startsWith(item.to)) return true;
    if (item.children?.some((c) => p.startsWith(c.to))) return true;
    return false;
  };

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
            {NAV.map((item) => {
              const active = isActiveTop(item);
              const hasChildren = !!item.children?.length;
              if (!hasChildren && item.to) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={cn(
                      "text-ink hover:text-champagne transition-colors",
                      active && "text-champagne",
                    )}
                    style={{ fontSize: 13, letterSpacing: "0.05em" }}
                  >
                    {item.label}
                  </Link>
                );
              }
              const isOpen = openMenu === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => enterMenu(item.label)}
                  onMouseLeave={leaveMenu}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1.5 text-ink hover:text-champagne transition-colors",
                      active && "text-champagne",
                    )}
                    style={{ fontSize: 13, letterSpacing: "0.05em" }}
                    onClick={() => setOpenMenu(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      size={12}
                      strokeWidth={1.5}
                      className={cn("transition-transform duration-300", isOpen && "rotate-180")}
                    />
                  </button>
                  <div
                    className={cn(
                      "absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-300",
                      isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1",
                    )}
                  >
                    <div className="min-w-[320px] bg-bone shadow-elevated overflow-hidden" style={{ borderTop: "1px solid var(--champagne)" }}>
                      <div className="py-2">
                        {item.children!.map((c) => (
                          <Link
                            key={c.label + c.to}
                            to={c.to}
                            className="group relative flex flex-col gap-1 px-6 py-4 hover:bg-ivory transition-colors"
                          >
                            <span
                              className="absolute left-0 top-0 bottom-0 w-[2px] bg-champagne scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300"
                            />
                            <span
                              className="font-display text-ink group-hover:text-champagne transition-colors leading-none"
                              style={{ fontSize: 17 }}
                            >
                              {c.label}
                            </span>
                            {c.sub && (
                              <span
                                className="text-ink/55"
                                style={{ fontSize: 12, letterSpacing: "0.01em" }}
                              >
                                {c.sub}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  </div>
                </div>
              );
            })}
          </nav>
          <div className="flex items-center justify-end gap-5 text-ink">
            <button aria-label="Search" className="hidden sm:block hover:text-champagne transition-colors">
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
        <div className="fixed inset-0 z-50 bg-bone lg:hidden overflow-y-auto">
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between mb-10">
              <Link to="/" onClick={() => setMobileOpen(false)} className="wordmark" style={{ fontSize: 20 }}>
                AIRONÉ
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-ink text-3xl leading-none"
                aria-label="Close menu"
              >
                ×
              </button>
            </div>

            <nav className="flex flex-col gap-10">
              {NAV.map((item) => {
                const active = isActiveTop(item);
                if (!item.children?.length && item.to) {
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "font-display leading-none",
                        active ? "text-champagne" : "text-ink",
                      )}
                      style={{ fontSize: 36 }}
                    >
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <div key={item.label}>
                    <p
                      className={cn(
                        "uppercase mb-4",
                        active ? "text-champagne" : "text-smoke",
                      )}
                      style={{ fontSize: 11, letterSpacing: "0.22em" }}
                    >
                      {item.label}
                    </p>
                    <ul className="space-y-3 pl-1">
                      {item.children!.map((c) => (
                        <li key={c.label + c.to}>
                          <Link
                            to={c.to}
                            onClick={() => setMobileOpen(false)}
                            className="font-display text-ink leading-tight block"
                            style={{ fontSize: 26 }}
                          >
                            {c.label}
                          </Link>
                          {c.sub && (
                            <span
                              className="text-smoke uppercase block mt-1"
                              style={{ fontSize: 10, letterSpacing: "0.18em" }}
                            >
                              {c.sub}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </nav>

            <div className="mt-14 pt-8 border-t border-ash flex items-center gap-8 text-ink">
              <Link
                to="/account/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2"
                style={{ fontSize: 13, letterSpacing: "0.05em" }}
              >
                <User size={16} strokeWidth={1.25} /> Account
              </Link>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  open();
                }}
                className="flex items-center gap-2"
                style={{ fontSize: 13, letterSpacing: "0.05em" }}
              >
                <ShoppingBag size={16} strokeWidth={1.25} /> Cart {count > 0 && `(${count})`}
              </button>
              <button
                className="flex items-center gap-2"
                style={{ fontSize: 13, letterSpacing: "0.05em" }}
                aria-label="Search"
              >
                <Search size={16} strokeWidth={1.25} /> Search
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
