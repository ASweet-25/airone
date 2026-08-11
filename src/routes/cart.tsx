import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/cart-context";

export const Route = createFileRoute("/cart")({
  component: () => {
    const { items, subtotal } = useCart();
    return (
      <div className="bg-bone min-h-screen">
        <Header />
        <section className="mx-auto max-w-[840px] px-6 py-32">
          <p className="eyebrow mb-6">Your Bag</p>
          <h1 className="font-display text-ink mb-16" style={{ fontSize: 72, lineHeight: 1 }}>The bag.</h1>
          {items.length === 0 ? (
            <p className="text-smoke" style={{ fontSize: 16 }}>
              Your bag is quiet. <Link to="/collections" className="link-champagne text-ink ml-2">Begin →</Link>
            </p>
          ) : (
            <>
              <ul className="border-t border-ash">
                {items.map((i) => (
                  <li key={i.product.slug + i.size} className="flex justify-between gap-5 py-6 border-b border-ash">
                    <div className="flex gap-5">
                      <div className="w-20 h-20 bg-ivory flex items-center justify-center text-champagne shrink-0 overflow-hidden">
                        {i.product.image ? (
                          <img src={i.product.image} alt={i.product.name} className="w-full h-full object-contain p-1" loading="lazy" />
                        ) : (
                          <span className="font-display text-lg">{i.product.name.slice(0, 2).toUpperCase()}</span>
                        )}
                      </div>
                      <div>
                      <p className="font-display text-2xl">{i.product.name}</p>
                      <p className="text-smoke" style={{ fontSize: 13 }}>{i.size} × {i.quantity}</p>
                      {i.subscribe && (
                        <p className="text-champagne mt-1" style={{ fontSize: 11, letterSpacing: "0.14em" }}>
                          SUBSCRIPTION · RENEWS MONTHLY
                        </p>
                      )}
                      </div>
                    </div>
                    <p className="text-ink">${(i.price * i.quantity).toFixed(0)}</p>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between items-baseline mt-12">
                <span className="eyebrow">Subtotal</span>
                <span className="font-display text-4xl">${subtotal.toFixed(0)}</span>
              </div>
              <Link
                to="/checkout"
                className="mt-10 flex h-14 w-full items-center justify-center bg-ink uppercase text-bone transition-colors hover:bg-ember"
                style={{ fontSize: 12, letterSpacing: "0.18em" }}
              >
                Checkout
              </Link>
              <p className="mt-4 text-center text-smoke" style={{ fontSize: 12 }}>
                No account required — subscriptions are managed by email.
              </p>
            </>
          )}
        </section>
        <Footer />
      </div>
    );
  },
});
