"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { productById } from "@/lib/data";

export type ItemLine = { key: string; type: "item"; id: string; qty: number; price: number };
export type BoxLine = { key: string; type: "box"; id: "box"; size: number; items: Record<string, number>; qty: 1; price: number };
export type Line = ItemLine | BoxLine;

type Ctx = {
  cart: Line[];
  count: number;
  total: number;
  qtyOf: (id: string) => number;
  setQty: (id: string, q: number) => void;
  addBox: (size: number, price: number, slots: string[]) => void;
  removeLine: (key: string) => void;
  toast: (msg: string) => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  bump: number;
};

const CartCtx = createContext<Ctx | null>(null);
const KEY = "bwb-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Line[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Restore the cart for this visitor.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setCart(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, loaded]);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastOn(true);
    if (t.current) clearTimeout(t.current);
    t.current = setTimeout(() => setToastOn(false), 2200);
  }, []);

  const qtyOf = useCallback(
    (id: string) => (cart.find((c) => c.type === "item" && c.id === id) as ItemLine | undefined)?.qty || 0,
    [cart]
  );

  const setQty = useCallback(
    (id: string, q: number) => {
      const p = productById(id);
      if (!p) return;
      setCart((prev) => {
        const line = prev.find((c) => c.type === "item" && c.id === id) as ItemLine | undefined;
        if (q <= 0) return prev.filter((c) => c !== line);
        if (line) return prev.map((c) => (c === line ? { ...line, qty: q } : c));
        return [...prev, { key: "i-" + id, type: "item", id, qty: q, price: p.price }];
      });
      setBump((b) => b + 1);
    },
    []
  );

  const addBox = useCallback((size: number, price: number, slots: string[]) => {
    const items: Record<string, number> = {};
    slots.forEach((id) => (items[id] = (items[id] || 0) + 1));
    setCart((prev) => [...prev, { key: "b-" + Date.now(), type: "box", id: "box", size, items, qty: 1, price }]);
    setBump((b) => b + 1);
  }, []);

  const removeLine = useCallback((key: string) => setCart((prev) => prev.filter((c) => c.key !== key)), []);

  const value = useMemo<Ctx>(
    () => ({
      cart,
      count: cart.reduce((s, c) => s + c.qty, 0),
      total: cart.reduce((s, c) => s + c.price * c.qty, 0),
      qtyOf,
      setQty,
      addBox,
      removeLine,
      toast,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      bump,
    }),
    [cart, qtyOf, setQty, addBox, removeLine, toast, drawerOpen, bump]
  );

  return (
    <CartCtx.Provider value={value}>
      {children}
      <div className={`toast${toastOn ? " on" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </CartCtx.Provider>
  );
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
