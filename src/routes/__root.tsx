import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { CartProvider } from "@/lib/cart-context";
import { CartDrawer } from "@/components/cart/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bone px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-ink" style={{ fontSize: 120, lineHeight: 1 }}>404</h1>
        <p className="eyebrow mt-6">Page not found</p>
        <p className="mt-4 text-smoke" style={{ fontSize: 14 }}>
          The page you're looking for has drifted away.
        </p>
        <div className="mt-10">
          <Link to="/" className="link-champagne text-ink" style={{ fontSize: 13, letterSpacing: "0.05em" }}>
            Return home →
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AIRONÉ — The art of subtle luxury" },
      { name: "description", content: "Hand-poured diffusers, perfume oils, and candles for spaces that speak softly." },
      { property: "og:title", content: "AIRONÉ" },
      { property: "og:description", content: "The art of subtle luxury." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <CartProvider>
      <Outlet />
      <CartDrawer />
    </CartProvider>
  );
}
