import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-context";
import { PRE_ORDER_NOTE } from "@/lib/mock-data";

import { FREE_SHIPPING_THRESHOLD as FREE_SHIP_THRESHOLD } from "@/lib/commerce";

export function CartDrawer() {
  const { isOpen, close, items, removeItem, updateQty, subtotal, bulkEligible, discount, bundleDiscount, bundleCount, total, count } = useCart();
  const hasPreOrder = items.some((i) => i.product.preOrder);
  const remaining = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-ink/30 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          />
          <motion.aside
            className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-bone z-50 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between px-8 py-6 border-b border-ash">
              <span className="eyebrow">Your bag · {items.length}</span>
              <button onClick={close} aria-label="Close cart" className="text-ink hover:text-champagne">
                <X size={18} strokeWidth={1.25} />
              </button>
            </div>

            {items.length > 0 && (
              <div className="px-8 py-5 border-b border-ash">
                <p className="text-smoke mb-3" style={{ fontSize: 12 }}>
                  {remaining > 0
                    ? `$${remaining.toFixed(0)} away from complimentary shipping`
                    : "Complimentary shipping unlocked"}
                </p>
                <div className="h-px bg-ash">
                  <div className="h-px bg-champagne transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="px-8 py-20 text-center">
                  <p className="font-display text-3xl text-ink mb-2">Your bag is empty.</p>
                  <p className="text-smoke" style={{ fontSize: 13 }}>
                    Begin with the discovery set.
                  </p>
                </div>
              ) : (
                <ul>
                  {items.map((item) => (
                    <li
                      key={item.product.slug + item.size}
                      className="px-8 py-6 border-b border-ash flex gap-5"
                    >
                      <div className="w-20 h-20 bg-ivory flex items-center justify-center text-champagne shrink-0 overflow-hidden">
                        {item.product.image ? (
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-contain p-1"
                            loading="lazy"
                          />
                        ) : (
                          <span className="font-display text-lg">
                            {item.product.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between gap-4">
                          <div>
                            <p className="font-display text-lg leading-tight">{item.product.name}</p>
                            <p className="text-smoke mt-0.5" style={{ fontSize: 12 }}>
                              {item.size}
                            </p>
                            {item.product.preOrder && (
                              <p className="text-champagne mt-1 uppercase" style={{ fontSize: 10, letterSpacing: "0.18em" }}>
                                Pre-order
                              </p>
                            )}
                          </div>
                          <p className="text-ink" style={{ fontSize: 14 }}>
                            ${(item.price * item.quantity).toFixed(0)}
                          </p>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-3 text-ink" style={{ fontSize: 13 }}>
                            <button onClick={() => updateQty(item.product.slug, item.size, item.quantity - 1)}>
                              –
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQty(item.product.slug, item.size, item.quantity + 1)}>
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.slug, item.size)}
                            className="text-smoke hover:text-ember"
                            style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="px-8 py-6 border-t border-ash bg-bone">
              {hasPreOrder && (
                <p className="text-champagne mb-3" style={{ fontSize: 12, lineHeight: 1.6 }}>
                  {PRE_ORDER_NOTE}
                </p>
              )}
              <p className="text-smoke mb-4" style={{ fontSize: 12, lineHeight: 1.6 }}>
                {bulkEligible
                  ? "15% bulk discount applied to your whole order."
                  : `Add ${3 - count} more item${3 - count === 1 ? "" : "s"} to save 15% on your whole order.`}
              </p>
              {bundleCount > 0 && (
                <div className="flex items-baseline justify-between mb-2 text-champagne" style={{ fontSize: 12 }}>
                  <span className="eyebrow">Scent + system · $10 off each</span>
                  <span>−${bundleDiscount.toFixed(2)}</span>
                </div>
              )}
              {bulkEligible && (
                <div className="flex items-baseline justify-between mb-2 text-champagne" style={{ fontSize: 12 }}>
                  <span className="eyebrow">Bulk discount</span>
                  <span>−${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between mb-5">
                <span className="eyebrow">{bulkEligible || bundleCount > 0 ? "Total" : "Subtotal"}</span>
                <span className="font-display text-3xl">${(bulkEligible || bundleCount > 0 ? total : subtotal).toFixed(0)}</span>
              </div>

              <Link
                to="/checkout"
                onClick={close}
                aria-disabled={items.length === 0}
                className={`flex h-14 w-full items-center justify-center bg-ink uppercase text-bone transition-colors hover:bg-ember ${
                  items.length === 0 ? "pointer-events-none opacity-40" : ""
                }`}
                style={{ fontSize: 12, letterSpacing: "0.18em" }}
              >
                Checkout
              </Link>
              <Link
                to="/cart"
                onClick={close}
                className="block text-center mt-4 text-smoke hover:text-champagne"
                style={{ fontSize: 12, letterSpacing: "0.05em" }}
              >
                View full bag
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
