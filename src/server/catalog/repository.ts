import "server-only";
import { canDisplay, isPromotable, type ComplianceContext } from "@/domain/compliance";
import type { Category, Product } from "@/domain/catalog/types";
import { flags } from "@/config/flags";
import { demoCategories, demoProducts } from "./demo-data";

/**
 * Acceso al catálogo. Fase 1: fuente en memoria (demo). Fase 3: misma interfaz
 * sobre Supabase (tabla `products` + RLS). Las pantallas no cambian.
 */

/**
 * Catálogo demo: activo por defecto en `npm run dev` (DEMO_CATALOG=false lo apaga),
 * opcional en staging con DEMO_CATALOG=true y SIEMPRE apagado con APP_ENV=production.
 */
export const isDemoCatalog = () => {
  if (process.env.APP_ENV === "production") return false;
  if (process.env.DEMO_CATALOG === "true") return true;
  return process.env.NODE_ENV === "development" && process.env.DEMO_CATALOG !== "false";
};

/** Productos reales: se cargan en Fase 3 (importador CSV/XLSX + revisión técnica). */
const realProducts: Product[] = [];
const realCategories: Category[] = [];

const source = () => (isDemoCatalog() ? { products: demoProducts, categories: demoCategories } : { products: realProducts, categories: realCategories });

const publicContext = (): ComplianceContext => ({
  publicChannelEnabled: flags.publicCatalog || isDemoCatalog(),
  isApprovedInstitution: false,
});

/** ¿Se puede comprar en línea? Requiere canal comercial habilitado (o demo, sin pago real). */
export const onlinePurchaseEnabled = () => flags.publicCommerce || isDemoCatalog();

const visible = (p: Product) =>
  canDisplay({ regulatoryClass: p.regulatoryClass, reviewState: p.reviewState, hasValidSanitaryRegistration: !!p.sanitaryRegistration }, "publico", publicContext());

export function getCategories(): Category[] {
  const { categories, products } = source();
  const used = new Set(products.filter(visible).map((p) => p.categorySlug));
  return categories.filter((c) => used.has(c.slug));
}

export type SortKey = "relevancia" | "precio-asc" | "precio-desc" | "nombre";
export const PAGE_SIZE = 12;

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function searchProducts(opts: { q?: string; category?: string; sort?: SortKey; page?: number; inStock?: boolean }) {
  let list = source().products.filter(visible);
  if (opts.category) list = list.filter((p) => p.categorySlug === opts.category);
  if (opts.inStock) list = list.filter((p) => p.stock > 0);
  if (opts.q) {
    const terms = norm(opts.q).split(/\s+/).filter(Boolean);
    list = list.filter((p) => {
      const hay = norm(`${p.name} ${p.sku} ${p.presentation} ${p.laboratory}`);
      return terms.every((t) => hay.includes(t));
    });
  }
  const sorted = [...list];
  switch (opts.sort) {
    case "precio-asc":
      sorted.sort((a, b) => a.priceCop - b.priceCop);
      break;
    case "precio-desc":
      sorted.sort((a, b) => b.priceCop - a.priceCop);
      break;
    case "nombre":
      sorted.sort((a, b) => a.name.localeCompare(b.name, "es"));
      break;
    default:
      sorted.sort((a, b) => Number(b.stock > 0) - Number(a.stock > 0));
  }
  const total = sorted.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, opts.page ?? 1), pages);
  return { items: sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), total, page, pages };
}

export function getProductBySlug(slug: string): Product | null {
  return source().products.find((p) => p.slug === slug && visible(p)) ?? null;
}

export function getProductsByIds(ids: string[]): Product[] {
  const set = new Set(ids);
  return source().products.filter((p) => set.has(p.id) && visible(p));
}

export function getFeaturedProducts(limit = 4): Product[] {
  // Destacados: solo productos promocionables (venta libre aprobada) y con existencias.
  return source()
    .products.filter(
      (p) =>
        visible(p) &&
        p.stock > 0 &&
        isPromotable({ regulatoryClass: p.regulatoryClass, reviewState: p.reviewState, hasValidSanitaryRegistration: !!p.sanitaryRegistration }),
    )
    .slice(0, limit);
}

export function getRelated(p: Product, limit = 4): Product[] {
  return source().products.filter((o) => o.id !== p.id && o.categorySlug === p.categorySlug && visible(o)).slice(0, limit);
}

export const categoryName = (slug: string) => source().categories.find((c) => c.slug === slug)?.name ?? slug;
