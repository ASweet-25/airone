import { Link } from "@tanstack/react-router";
import { Instagram, Github } from "lucide-react";

const COLS = [
  {
    head: "Shop",
    links: [
      { label: "Diffusers", to: "/collections/diffusers" },
      { label: "Scents", to: "/collections/scents" },
      { label: "Home & Body", to: "/collections/home-body" },
      { label: "Gift Sets", to: "/collections/gift-sets" },
      { label: "Sample Pack", to: "/samples" },
    ],
  },
  {
    head: "Care",
    links: [
      { label: "Shipping", to: "/journal" },
      { label: "Returns", to: "/journal" },
      { label: "Contact", to: "/journal" },
      { label: "FAQ", to: "/journal" },
    ],
  },
  {
    head: "Trade",
    links: [
      { label: "Wholesale", to: "/trade" },
      { label: "Stockists", to: "/stockists" },
      { label: "Hospitality", to: "/trade" },
    ],
  },
  {
    head: "About",
    links: [
      { label: "Our Story", to: "/story" },
      { label: "Journal", to: "/journal" },
      { label: "Scent Quiz", to: "/scent-quiz" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-noir text-bone overflow-hidden">
      <div className="hairline-gold absolute top-0 left-0 right-0" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, var(--champagne), transparent 70%)" }} />
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10 pt-32 pb-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <div className="lg:col-span-6">
            <div className="wordmark shimmer-gold leading-none" style={{ fontSize: "clamp(48px, 9vw, 112px)" }}>
              AIRONÉ
            </div>
            <p className="mt-6 text-bone/50 italic font-display" style={{ fontSize: 18 }}>
              The art of subtle luxury.
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {COLS.map((col) => (
              <div key={col.head}>
                <div className="uppercase mb-5" style={{ fontSize: 11, letterSpacing: "0.22em", color: "var(--champagne-light)" }}>
                  {col.head}
                </div>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-bone/70 hover:text-champagne-light transition-colors"
                        style={{ fontSize: 13 }}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-champagne/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-bone/50" style={{ fontSize: 11, letterSpacing: "0.05em" }}>
            © 2026 Aironé Maison. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-bone/70">
            <a href="#" aria-label="Instagram" className="hover:text-champagne-light transition-colors">
              <Instagram size={16} strokeWidth={1.25} />
            </a>
            <a href="#" aria-label="Pinterest" className="hover:text-champagne-light transition-colors">
              <Github size={16} strokeWidth={1.25} />
            </a>
            <a href="#" aria-label="TikTok" className="hover:text-champagne-light transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
          </div>
          <span className="text-bone/50" style={{ fontSize: 11, letterSpacing: "0.22em" }}>
            USD $
          </span>
        </div>
      </div>
    </footer>
  );
}
