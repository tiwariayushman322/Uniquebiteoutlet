import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem } from './data';

export interface CartLine extends CartItem {
  key: string;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  total: number;
  add: (item: CartItem) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const lineKey = (name: string, size: string) => `${name}__${size}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const value = useMemo<CartContextValue>(() => {
    const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    return {
      lines,
      count,
      total,
      add: (item) =>
        setLines((prev) => {
          const key = lineKey(item.name, item.size);
          const existing = prev.find((l) => l.key === key);
          if (existing) {
            return prev.map((l) =>
              l.key === key ? { ...l, qty: l.qty + item.qty } : l
            );
          }
          return [...prev, { ...item, key }];
        }),
      remove: (key) => setLines((prev) => prev.filter((l) => l.key !== key)),
      clear: () => setLines([]),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
