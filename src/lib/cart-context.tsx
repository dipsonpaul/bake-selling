"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Cake, CartItem } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  bump: number;
  lastAddedName: string | null;
  addItem: (cake: Cake, quantity?: number) => void;
  updateQuantity: (cakeId: string, quantity: number) => void;
  removeItem: (cakeId: string) => void;
  clearCart: () => void;
  getQuantity: (cakeId: string) => number;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "kcym-vaduthala-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [bump, setBump] = useState(0);
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore bad local storage
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const addItem = useCallback((cake: Cake, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.cakeId === cake.id);
      if (existing) {
        return current.map((item) =>
          item.cakeId === cake.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...current,
        {
          cakeId: cake.id,
          name: cake.name,
          price: cake.price,
          quantity,
        },
      ];
    });
    setLastAddedName(cake.name);
    setBump((value) => value + 1);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return {
      items,
      itemCount,
      subtotal,
      bump,
      lastAddedName,
      addItem,
      updateQuantity: (cakeId, quantity) => {
        setItems((current) =>
          current
            .map((item) =>
              item.cakeId === cakeId ? { ...item, quantity } : item,
            )
            .filter((item) => item.quantity > 0),
        );
      },
      removeItem: (cakeId) => {
        setItems((current) => current.filter((item) => item.cakeId !== cakeId));
      },
      clearCart: () => setItems([]),
      getQuantity: (cakeId) =>
        items.find((item) => item.cakeId === cakeId)?.quantity ?? 0,
    };
  }, [addItem, bump, items, lastAddedName]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
