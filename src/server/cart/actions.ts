"use server";

import { z } from "zod";
import { getProductsByIds, onlinePurchaseEnabled } from "@/server/catalog/repository";
import { priceCart, type PricedCart } from "./pricing";

const input = z.array(z.object({ productId: z.string().max(64), qty: z.number().int().min(0).max(999) })).max(100);

export async function quoteCart(raw: unknown): Promise<{ ok: true; cart: PricedCart; checkoutEnabled: false; reason: string } | { ok: false }> {
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false };
  const products = getProductsByIds(parsed.data.map((l) => l.productId));
  const cart = priceCart(parsed.data, products);
  // El checkout real (Wompi sandbox, webhooks, reserva de inventario) se habilita en Fase 5.
  return {
    ok: true,
    cart,
    checkoutEnabled: false,
    reason: onlinePurchaseEnabled()
      ? "El pago en línea estará disponible cuando se configure la pasarela Wompi."
      : "La venta en línea se habilitará tras la validación sanitaria.",
  };
}
