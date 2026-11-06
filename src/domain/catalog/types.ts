import type { RegulatoryClass, ReviewState } from "@/domain/compliance";

/** Precios y costos en pesos colombianos ENTEROS (sin decimales flotantes). */
export type COP = number;

export interface Category {
  slug: string;
  name: string;
  icon: CategoryIcon;
}

export type CategoryIcon = "Stethoscope" | "Bandage" | "Sparkles" | "ShieldPlus" | "Accessibility" | "Baby";

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categorySlug: string;
  laboratory: string;
  presentation: string;
  description: string;
  priceCop: COP;
  stock: number;
  regulatoryClass: RegulatoryClass;
  reviewState: ReviewState;
  sanitaryRegistration: string | null;
  storage?: string;
  /** Datos sintéticos: jamás deben publicarse en producción. */
  isDemo: boolean;
}

export type Availability = "disponible" | "pocas_unidades" | "agotado";
export type PurchaseMode = "compra" | "cotizacion";

export const availabilityOf = (stock: number): Availability => (stock <= 0 ? "agotado" : stock <= 5 ? "pocas_unidades" : "disponible");

export const formatCop = (v: COP) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(v);
