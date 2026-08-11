import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import { products as catalog, type Product } from "@/lib/mock-data";

const STORAGE_KEY = "airone.bag.v1";

export const BULK_MIN_ITEMS = 3;
export const BULK_DISCOUNT_RATE = 0.15;
/** $10 off each scent bought alongside a system. */
export const BUNDLE_DISCOUNT = 10;

export interface CartItem {
  product: Product;
  size: string;
  price: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (product: Product, size: string, price: number, quantity?: number) => void;
  removeItem: (slug: string, size: string) => void;
  updateQty: (slug: string, size: string, qty: number) => void;
  count: number;
  subtotal: number;
  bulkEligible: boolean;
  discount: number;
  bundleDiscount: number;
  bundleCount: number;
  total: number;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/** Rehydrates a stored bag against the live catalog so prices are never stale. */
function readStored(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { slug: string; size: string; quantity: number }[];
    if (!Array.isArray(parsed)) return [];
    const items: CartItem[] = [];
    for (const entry of parsed) {
      const product = catalog.find((p) => p.slug === entry.slug);
      if (!product) continue;
      const size = product.sizes.find((s) => s.label === entry.size);
      if (!size) continue;
      const quantity = Math.min(20, Math.max(1, Math.round(Number(entry.quantity) || 1)));
      items.push({ product, size: size.label, price: size.price, quantity });
    }
    return items;
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate after mount so SSR markup and first client render always match.
  useEffect(() => {
    setItems(readStored());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
          items.map((i) => ({ slug: i.product.slug, size: i.size, quantity: i.quantity })),
        ),
      );
    } catch {
      /* storage unavailable (private mode) — bag stays in memory */
    }
  }, [items, hydrated]);


  const addItem = useCallback(
    (product: Product, size: string, price: number, quantity = 1) => {
      setItems((prev) => {
        const ix = prev.findIndex((i) => i.product.slug === product.slug && i.size === size);
        if (ix >= 0) {
          const copy = [...prev];
          copy[ix] = { ...copy[ix], quantity: copy[ix].quantity + quantity };
          return copy;
        }
        return [...prev, { product, size, price, quantity }];
      });
      setIsOpen(true);
    },
    [],
  );

  const clear = useCallback(() => setItems([]), []);

  const removeItem = useCallback((slug: string, size: string) => {
    setItems((p) => p.filter((i) => !(i.product.slug === slug && i.size === size)));
  }, []);

  const updateQty = useCallback((slug: string, size: string, qty: number) => {
    setItems((p) =>
      p
        .map((i) => (i.product.slug === slug && i.size === size ? { ...i, quantity: qty } : i))
        .filter((i) => i.quantity > 0),
    );
  }, []);

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const bulkEligible = count >= BULK_MIN_ITEMS;
  const discount = bulkEligible ? subtotal * BULK_DISCOUNT_RATE : 0;

  const systemQty = items
    .filter((i) => i.product.category === "diffusers")
    .reduce((s, i) => s + i.quantity, 0);
  const scentQty = items
    .filter((i) => i.product.category !== "diffusers")
    .reduce((s, i) => s + i.quantity, 0);
  const bundleCount = Math.min(systemQty, scentQty);
  const bundleDiscount = bundleCount * BUNDLE_DISCOUNT;

  const total = Math.max(0, subtotal - discount - bundleDiscount);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
        toggle: () => setIsOpen((o) => !o),
        addItem,
        removeItem,
        updateQty,
        count,
        subtotal,
        bulkEligible,
        discount,
        bundleDiscount,
        bundleCount,
        total,
        clear,

      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
