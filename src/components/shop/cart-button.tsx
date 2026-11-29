"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "./cart-store";

export function CartButton() {
  const { count } = useCart();
  return (
    <Link
      href="/maxifarma/carrito"
      aria-label={count ? `Carrito: ${count} producto${count === 1 ? "" : "s"}` : "Carrito vacío"}
      className="relative inline-flex h-10 items-center gap-2 rounded-lg px-2.5 text-navy transition-colors hover:bg-mist"
    >
      <ShoppingCart aria-hidden className="h-[1.35rem] w-[1.35rem]" />
      <span className="hidden text-sm font-semibold xl:inline">Carrito</span>
      {count > 0 && (
        <span className="absolute left-6 top-0 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-pulse px-1 text-[0.6875rem] font-bold text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
