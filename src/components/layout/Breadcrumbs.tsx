import { Link } from "@tanstack/react-router";

export interface Crumb {
  label: string;
  to?: string;
  params?: Record<string, string>;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mx-auto max-w-[1280px] px-6 lg:px-10 pt-8"
    >
      <ol
        className="flex flex-wrap items-center gap-2 uppercase"
        style={{ fontSize: 11, letterSpacing: "0.18em" }}
      >
        <li>
          <Link to="/" className="text-smoke hover:text-ink transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              <span className="text-ash">/</span>
              {last || !item.to ? (
                <span className="text-champagne">{item.label}</span>
              ) : (
                <Link
                  to={item.to as never}
                  params={(item.params ?? {}) as never}
                  className="text-smoke hover:text-ink transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
