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
                  <li key={i.product.slug + i.size} className="flex justify-between py-6 border-b border-ash">
                    <div>
                      <p className="font-display text-2xl">{i.product.name}</p>
                      <p className="text-smoke" style={{ fontSize: 13 }}>{i.size} × {i.quantity}</p>
                    </div>
                    <p className="text-ink">${(i.price * i.quantity).toFixed(0)}</p>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between items-baseline mt-12">
                <span className="eyebrow">Subtotal</span>
                <span className="font-display text-4xl">${subtotal.toFixed(0)}</span>
              </div>
            </>
          )}
        </section>
        <Footer />
      </div>
    );
  },
});
