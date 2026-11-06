"use client";

import { useSyncExternalStore } from "react";

/**
 * Carrito temporal en el navegador (solo IDs y cantidades, nunca precios).
 * Los precios y existencias se recalculan siempre en el servidor.
 */
export interface CartItem {
  productId: string;
  qty: number;
}

const KEY = "mx-cart-v1";
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;
const EMPTY: CartItem[] = [];

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(raw)
      ? raw.filter((i) => typeof i?.productId === "string" && Number.isInteger(i?.qty) && i.qty > 0).slice(0, 100)
      : [];
  } catch {
    cache = [];
  }
  return cache!;
}

function write(items: CartItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* almacenamiento no disponible: el carrito vive solo en memoria */
  }
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      cache = null;
      listeners.forEach((l) => l());
    }
  });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    items,
    count: items.reduce((s, i) => s + i.qty, 0),
    add: (productId: string, qty = 1) => {
      const cur = read();
      const found = cur.find((i) => i.productId === productId);
      write(found ? cur.map((i) => (i.productId === productId ? { ...i, qty: Math.min(i.qty + qty, 99) } : i)) : [...cur, { productId, qty }]);
    },
    setQty: (productId: string, qty: number) =>
      write(qty <= 0 ? read().filter((i) => i.productId !== productId) : read().map((i) => (i.productId === productId ? { ...i, qty: Math.min(qty, 99) } : i))),
    remove: (productId: string) => write(read().filter((i) => i.productId !== productId)),
    clear: () => write([]),
  };
}
