"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { AlertTriangle, Loader2, Lock, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "./cart-store";
import { quoteCart } from "@/server/cart/actions";
import type { PricedCart } from "@/server/cart/pricing";
import { formatCop } from "@/domain/catalog/types";
import { Button, ButtonLink } from "@/components/ui/button";

type Quote = { cart: PricedCart; reason: string } | null;

export function CartView() {
  const { items, setQty, remove, count } = useCart();
  const [quote, setQuote] = useState<Quote>(null);
  const [error, setError] = useState(false);
  const [pending, start] = useTransition();
  const signature = JSON.stringify(items);

  // Cada cambio del carrito se re-cotiza en el servidor (precio y stock reales).
  useEffect(() => {
    start(async () => {
      const r = await quoteCart(JSON.parse(signature));
      if (r.ok) {
        setQuote({ cart: r.cart, reason: r.reason });
        setError(false);
      } else setError(true);
    });
  }, [signature]);

  if (count === 0) {
    return (
      <div className="mt-10 flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-navy/20 bg-ice px-6 py-20 text-center">
        <ShoppingCart aria-hidden className="h-12 w-12 text-navy/40" strokeWidth={1.25} />
        <h2 className="mt-4 text-xl font-bold text-navy">Su carrito está vacío</h2>
        <p className="mt-2 text-muted">Explore nuestros productos y agréguelos aquí.</p>
        <ButtonLink href="/maxifarma/catalogo" className="mt-6">
          Ver productos
        </ButtonLink>
      </div>
    );
  }

  const cart = quote?.cart;
  const hasDemo = cart?.lines.some((l) => l.isDemo);

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
      <section aria-label="Productos en el carrito">
        {error && (
          <p role="alert" className="mb-4 flex items-center gap-2 rounded-lg border border-[#ecd6b4] bg-[#fdf8f0] p-4 text-sm">
            <AlertTriangle aria-hidden className="h-4 w-4 text-warning" /> No pudimos actualizar el carrito. Recargue la página.
          </p>
        )}
        {!cart ? (
          <div className="space-y-3" aria-busy="true">
            {items.map((i) => (
              <div key={i.productId} className="h-28 rounded-[var(--radius-card)] bg-ice motion-safe:animate-pulse" />
            ))}
          </div>
        ) : (
          <ul className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
            {cart.lines.map((l) => (
              <li key={l.productId} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <Link href={`/maxifarma/producto/${l.slug}`} className="font-bold text-navy hover:underline">
                    {l.name}
                  </Link>
                  {l.isDemo && <span className="ml-2 rounded bg-warning px-1.5 py-0.5 text-[0.625rem] font-bold uppercase text-white">Demo</span>}
                  <p className="text-sm text-muted">
                    {l.presentation} · {formatCop(l.unitPriceCop)} c/u
                  </p>
                  {l.adjusted && (
                    <p className="mt-1 text-sm font-medium text-warning">
                      {l.adjusted === "sin_stock" ? "Sin existencias: retírelo para continuar." : `Cantidad ajustada a las ${l.stock} unidades disponibles.`}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-lg border border-line" role="group" aria-label={`Cantidad de ${l.name}`}>
                    <button type="button" onClick={() => setQty(l.productId, l.qty - 1)} className="p-2.5 text-navy hover:bg-ice" aria-label="Disminuir cantidad">
                      <Minus aria-hidden className="h-4 w-4" />
                    </button>
                    <span className="w-9 text-center font-semibold tabular-nums">{l.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(l.productId, l.qty + 1)}
                      disabled={l.qty >= l.stock}
                      className="p-2.5 text-navy hover:bg-ice disabled:opacity-30"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus aria-hidden className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="w-28 text-right font-bold tabular-nums text-ink">{formatCop(l.lineTotalCop)}</p>
                  <button type="button" onClick={() => remove(l.productId)} className="rounded-lg p-2 text-muted hover:bg-ice hover:text-danger" aria-label={`Eliminar ${l.name}`}>
                    <Trash2 aria-hidden className="h-5 w-5" />
                  </button>
                </div>
              </li>
            ))}
            {cart.removed.map((id) => (
              <li key={id} className="flex items-center justify-between p-5 text-sm text-muted">
                Un producto ya no está disponible y fue retirado.
                <button type="button" onClick={() => remove(id)} className="font-semibold text-navy underline">
                  Entendido
                </button>
              </li>
            ))}
          </ul>
        )}
        <Link href="/maxifarma/catalogo" className="mt-6 inline-block text-sm font-semibold text-navy hover:underline">
          ← Seguir comprando
        </Link>
      </section>

      <aside aria-label="Resumen del pedido" className="h-fit rounded-[var(--radius-card)] border border-line bg-white p-6 lg:sticky lg:top-28">
        <h2 className="text-lg font-bold text-navy">Resumen</h2>
        <dl className="mt-5 space-y-3 text-[0.9375rem]">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal ({cart?.itemCount ?? count} unidades)</dt>
            <dd className="font-semibold tabular-nums">{cart ? formatCop(cart.subtotalCop) : "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Envío</dt>
            <dd className="text-muted">Se calcula al pagar</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-lg">
            <dt className="font-bold text-ink">Total estimado</dt>
            <dd className="font-bold tabular-nums text-ink">{cart ? formatCop(cart.subtotalCop) : "—"}</dd>
          </div>
        </dl>
        <Button size="lg" disabled className="mt-6 w-full">
          {pending ? <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> : <Lock aria-hidden className="h-4 w-4" />} Ir a pagar
        </Button>
        <p className="mt-3 text-center text-xs leading-relaxed text-muted">
          {hasDemo ? "Los productos de demostración no se pueden comprar. " : ""}
          {quote?.reason}
        </p>
        <p className="mt-4 border-t border-line pt-4 text-xs text-muted">Precios y existencias verificados en el servidor en cada cambio.</p>
      </aside>
    </div>
  );
}
