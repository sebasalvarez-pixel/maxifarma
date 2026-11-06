import type { COP, Product } from "@/domain/catalog/types";

export interface CartLineInput {
  productId: string;
  qty: number;
}
export interface PricedLine {
  productId: string;
  slug: string;
  name: string;
  presentation: string;
  unitPriceCop: COP;
  qty: number;
  lineTotalCop: COP;
  stock: number;
  isDemo: boolean;
  adjusted?: "sin_stock" | "cantidad_ajustada";
}
export interface PricedCart {
  lines: PricedLine[];
  removed: string[];
  subtotalCop: COP;
  itemCount: number;
}

export const MAX_QTY_PER_LINE = 99;

/**
 * Calcula el carrito SOLO con precios y existencias del servidor. Lo que envía el
 * cliente (cantidades) se sanea; los precios del cliente nunca se usan.
 * Función pura: testeable sin base de datos.
 */
export function priceCart(input: CartLineInput[], products: Product[]): PricedCart {
  const byId = new Map(products.map((p) => [p.id, p]));
  const merged = new Map<string, number>();
  for (const l of input) {
    const q = Math.floor(Number(l.qty));
    if (!l.productId || !Number.isFinite(q) || q <= 0) continue;
    merged.set(l.productId, (merged.get(l.productId) ?? 0) + q);
  }

  const lines: PricedLine[] = [];
  const removed: string[] = [];
  for (const [id, wanted] of merged) {
    const p = byId.get(id);
    if (!p) {
      removed.push(id);
      continue;
    }
    const cap = Math.min(p.stock, MAX_QTY_PER_LINE);
    const qty = Math.min(wanted, cap);
    lines.push({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      presentation: p.presentation,
      unitPriceCop: p.priceCop,
      qty,
      lineTotalCop: p.priceCop * qty,
      stock: p.stock,
      isDemo: p.isDemo,
      adjusted: cap === 0 ? "sin_stock" : qty < wanted ? "cantidad_ajustada" : undefined,
    });
  }
  const subtotalCop = lines.reduce((s, l) => s + l.lineTotalCop, 0);
  return { lines, removed, subtotalCop, itemCount: lines.reduce((s, l) => s + l.qty, 0) };
}
