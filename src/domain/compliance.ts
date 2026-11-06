/**
 * Núcleo de reglas sanitarias (ComplianceRules). Fase 1: tipos y política base,
 * puros y testeados. Fase 3: lo consumen catálogo, buscador, carrito, cupones,
 * API, sitemap, email y panel — SIEMPRE en servidor.
 *
 * Referencias a revalidar antes de producción: Res. 1896/2023 (arts. 23–26),
 * Decreto 334/2022, Decreto 780/2016, Ley 1581/2012.
 */

export const REGULATORY_CLASSES = ["INSTITUCIONAL", "VENTA_LIBRE", "FORMULA_MEDICA", "CONTROL_ESPECIAL", "NO_PUBLICABLE"] as const;
export type RegulatoryClass = (typeof REGULATORY_CLASSES)[number];

export const REVIEW_STATES = ["borrador", "revision_tecnica", "aprobado", "publicado", "bloqueado", "archivado"] as const;
export type ReviewState = (typeof REVIEW_STATES)[number];

export type Channel = "publico" | "busqueda_especifica" | "institucional" | "promocional";

export interface ComplianceContext {
  /** Habilitación de venta/exhibición pública verificada (feature flag de servidor). */
  publicChannelEnabled: boolean;
  /** El solicitante es una organización validada por administración. */
  isApprovedInstitution: boolean;
}

export interface ProductCompliance {
  regulatoryClass: RegulatoryClass | null;
  reviewState: ReviewState;
  /** Registro sanitario cargado y vigente (verificado por dirección técnica). */
  hasValidSanitaryRegistration: boolean;
}

export const CLASS_LABELS: Record<RegulatoryClass, { label: string; description: string }> = {
  INSTITUCIONAL: { label: "Canal institucional", description: "Solo visible para organizaciones validadas. Modalidad cotización." },
  VENTA_LIBRE: { label: "Venta libre", description: "Visible al público solo si el canal está habilitado. Sin claims de consumo." },
  FORMULA_MEDICA: {
    label: "Venta bajo fórmula médica",
    description: "Sin promoción, banners ni descuentos. Solo información reglamentaria tras búsqueda específica, si el canal está autorizado.",
  },
  CONTROL_ESPECIAL: { label: "Control especial / restringido", description: "Bloqueado por defecto; requiere proceso jurídico y técnico documentado." },
  NO_PUBLICABLE: { label: "No publicable", description: "No se muestra en ningún canal digital." },
};

/**
 * ¿Puede mostrarse el producto en el canal indicado? Denegar por defecto:
 * sin clasificación, sin aprobación o sin registro, la respuesta es NO.
 */
export function canDisplay(p: ProductCompliance, channel: Channel, ctx: ComplianceContext): boolean {
  if (!p.regulatoryClass || p.regulatoryClass === "NO_PUBLICABLE" || p.regulatoryClass === "CONTROL_ESPECIAL") return false;
  if (p.reviewState !== "publicado") return false;
  if (!p.hasValidSanitaryRegistration) return false;

  switch (p.regulatoryClass) {
    case "INSTITUCIONAL":
      return channel === "institucional" && ctx.isApprovedInstitution;
    case "VENTA_LIBRE":
      if (channel === "institucional") return ctx.isApprovedInstitution;
      // Las promociones requieren además aprobación específica de campaña (Fase 6).
      return channel !== "promocional" && ctx.publicChannelEnabled;
    case "FORMULA_MEDICA":
      if (channel === "institucional") return ctx.isApprovedInstitution;
      return channel === "busqueda_especifica" && ctx.publicChannelEnabled;
  }
}

/** Solo productos de venta libre pueden entrar en cupones o campañas, y aun así requieren aprobación. */
export const isPromotable = (p: ProductCompliance) =>
  p.regulatoryClass === "VENTA_LIBRE" && p.reviewState === "publicado" && p.hasValidSanitaryRegistration;
