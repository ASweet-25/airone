import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Product } from "@/lib/mock-data";

export interface CartItem {
  product: Product;
  size: string;
  price: number;
  quantity: number;
  subscribe?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (
    product: Product,
    size: string,
    price: number,
    quantity?: number,
    subscribe?: boolean,
  ) => void;
  removeItem: (slug: string, size: string) => void;
  updateQty: (slug: string, size: string, qty: number) => void;
  count: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback(
    (product: Product, size: string, price: number, quantity = 1, subscribe = false) => {
      setItems((prev) => {
        const ix = prev.findIndex(
          (i) =>
            i.product.slug === product.slug &&
            i.size === size &&
            Boolean(i.subscribe) === subscribe,
        );
        if (ix >= 0) {
          const copy = [...prev];
          copy[ix] = { ...copy[ix], quantity: copy[ix].quantity + quantity };
          return copy;
        }
        return [...prev, { product, size, price, quantity, subscribe }];
      });
      setIsOpen(true);
    },
    [],
  );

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
