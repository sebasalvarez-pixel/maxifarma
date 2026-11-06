import { describe, expect, it } from "vitest";
import { priceCart } from "@/server/cart/pricing";
import type { Product } from "@/domain/catalog/types";

const base: Omit<Product, "id" | "slug" | "priceCop" | "stock"> = {
  sku: "X", name: "P", categorySlug: "c", laboratory: "L", presentation: "U", description: "",
  regulatoryClass: "VENTA_LIBRE", reviewState: "publicado", sanitaryRegistration: "R", isDemo: false,
};
const a: Product = { ...base, id: "a", slug: "a", priceCop: 12900, stock: 10 };
const b: Product = { ...base, id: "b", slug: "b", priceCop: 5000, stock: 2 };
const z: Product = { ...base, id: "z", slug: "z", priceCop: 1000, stock: 0 };

describe("priceCart", () => {
  it("usa precios del servidor y suma en enteros COP", () => {
    const r = priceCart([{ productId: "a", qty: 3 }, { productId: "b", qty: 1 }], [a, b]);
    expect(r.subtotalCop).toBe(12900 * 3 + 5000);
    expect(Number.isInteger(r.subtotalCop)).toBe(true);
    expect(r.itemCount).toBe(4);
  });
  it("ajusta cantidades al stock disponible", () => {
    const r = priceCart([{ productId: "b", qty: 5 }], [b]);
    expect(r.lines[0].qty).toBe(2);
    expect(r.lines[0].adjusted).toBe("cantidad_ajustada");
  });
  it("marca productos sin stock con total cero", () => {
    const r = priceCart([{ productId: "z", qty: 1 }], [z]);
    expect(r.lines[0]).toMatchObject({ qty: 0, lineTotalCop: 0, adjusted: "sin_stock" });
  });
  it("retira productos inexistentes o no visibles", () => {
    const r = priceCart([{ productId: "fantasma", qty: 1 }], [a]);
    expect(r.removed).toEqual(["fantasma"]);
    expect(r.subtotalCop).toBe(0);
  });
  it("ignora cantidades inválidas y fusiona duplicados", () => {
    const r = priceCart(
      [{ productId: "a", qty: -2 }, { productId: "a", qty: 1.7 }, { productId: "a", qty: 2 }, { productId: "b", qty: Number.NaN }],
      [a, b],
    );
    expect(r.lines).toHaveLength(1);
    expect(r.lines[0].qty).toBe(3);
  });
});
