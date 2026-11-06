import "server-only";

/**
 * Feature flags evaluados en servidor. Por defecto todo lo regulado está APAGADO.
 * Solo se activan por variable de entorno tras validación sanitaria y legal
 * documentada (ver docs/CHECKLIST-PRODUCCION.md).
 */
const on = (v: string | undefined) => v === "true";

export const flags = {
  /** Venta pública (B2C). Requiere habilitación de venta a distancia verificada. */
  publicCommerce: on(process.env.FEATURE_PUBLIC_COMMERCE),
  /** Catálogo público de productos elegibles (Fase 3). */
  publicCatalog: on(process.env.FEATURE_PUBLIC_CATALOG),
} as const;

/** Modo de operación derivado: sin habilitación, solo institucional + cotización. */
export const operatingMode = () => (flags.publicCommerce ? "comercio" : "institucional") as "comercio" | "institucional";
