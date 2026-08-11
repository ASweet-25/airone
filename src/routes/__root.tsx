import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { CartProvider } from "@/lib/cart-context";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { NewsletterPopup } from "@/components/ui/NewsletterPopup";
import { PaymentTestModeBanner } from "@/components/payments/PaymentTestModeBanner";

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
      { property: "og:title", content: "AIRONÉ — The art of subtle luxury" },
      { property: "og:description", content: "Hand-poured diffusers, perfume oils, and candles for spaces that speak softly." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "AIRONÉ — The art of subtle luxury" },
      { name: "twitter:description", content: "Hand-poured diffusers, perfume oils, and candles for spaces that speak softly." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4e45147f-e2ae-4cc8-b195-b1495173ed88/id-preview-bcef9828--cb1bda30-965b-4438-9860-4826dd5ec3e0.lovable.app-1777902247437.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4e45147f-e2ae-4cc8-b195-b1495173ed88/id-preview-bcef9828--cb1bda30-965b-4438-9860-4826dd5ec3e0.lovable.app-1777902247437.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500&display=swap" },
    ],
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
      <PaymentTestModeBanner />
      <Outlet />
      <CartDrawer />
      <MobileTabBar />
      <NewsletterPopup />
    </CartProvider>
  );
}
