/**
 * Datos corporativos de MAXIFARMA INC SAS.
 *
 * Fuente: brochure corporativo suministrado. TODOS estos datos deben ser
 * confirmados por la empresa antes de producción. En la Fase 2 este archivo
 * pasa a ser el valor por defecto (seed) de la tabla `settings`, editable
 * desde /admin.
 */

export const site = {
  legalName: "MAXIFARMA INC SAS",
  shortName: "MAXIFARMA",
  foundedYear: 2016,
  tagline: "Soluciones farmacéuticas que conectan calidad, oportunidad y confianza.",
  description:
    "Comercialización, distribución y dispensación de tecnologías de la salud, con atención humana y capacidad logística.",
  /** Dominio pendiente de confirmar/contratar. Configurable con NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "es-CO",
  timeZone: "America/Bogota",
  currency: "COP",

  contact: {
    address: {
      street: "Calle 15 #7-94",
      neighborhood: "Barrio Quirinal",
      city: "Neiva",
      region: "Huila",
      country: "Colombia",
      countryCode: "CO",
    },
    phones: [
      { label: "Línea 1", number: "3053979307" },
      { label: "Línea 2", number: "3142061726" },
    ],
    emails: [
      { label: "Dirección", address: "direccion@maxifarma.com.co" },
      { label: "Grupo farmacéutico", address: "grupofarmaceuticogfic@gmail.com" },
    ],
    /**
     * Número para WhatsApp en formato internacional, sin "+".
     * PENDIENTE: confirmar cuál línea opera WhatsApp.
     */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "573053979307",
    /** El brochure no informa horarios: null = no se muestran horarios. */
    businessHours: null as null | { days: string; hours: string }[],
  },

  /** Sin URLs confirmadas: un arreglo vacío oculta el bloque de redes. */
  social: [] as { network: "facebook" | "instagram" | "linkedin" | "youtube" | "x"; url: string }[],

  /** Recursos que aún no existen. null = la interfaz muestra estado pendiente. */
  assets: {
    institutionalVideoUrl: null as string | null,
    catalogPdf: null as null | { url: string; version: string; updatedAt: string },
  },
} as const;

export type Site = typeof site;

export const formatPhone = (n: string) => n.replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");
export const fullAddress = () => {
  const a = site.contact.address;
  return `${a.street}, ${a.neighborhood}, ${a.city}, ${a.region}, ${a.country}`;
};
