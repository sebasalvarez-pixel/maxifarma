/**
 * Ecosistema MAXAR Holding Group: fuente única de datos del grupo y sus empresas.
 *
 * Para incorporar una nueva empresa: añadir un objeto a `companies` (con su
 * ruta y su identidad) y crear su carpeta en src/app/<slug>. El portal, el
 * selector de empresas, el pie de página y el sitemap la incluyen solos.
 *
 * Fuentes: MAXIFARMA → brochure corporativo MAXIFARMA. D&M → «Brochure DyM
 * FINAL 6.pdf» (vigencia agosto de 2026). MAXAR → conceptos indicados por el
 * cliente; el sitio actual maxarholding.com no fue accesible durante el
 * desarrollo (ver docs/ECOSISTEMA.md: contenidos por confirmar).
 */

export type CompanySlug = "maxifarma" | "dym";

export interface CompanyContact {
  phones: string[];
  emails: string[];
  /** Número para WhatsApp (57 + 10 dígitos). Confirmar que la línea tenga WhatsApp. */
  whatsapp: string;
  address: { street: string; neighborhood: string; city: string; region: string };
}

export interface Company {
  slug: CompanySlug;
  href: `/${string}`;
  shortName: string;
  legalName: string;
  nit?: string;
  unit: string;
  tagline: string;
  summary: string;
  lines: string[];
  contact: CompanyContact;
  /** Logo original. `onDark` indica que el archivo es para fondos oscuros. */
  logo: { src: string; width: number; height: number; onDark: boolean };
  colors: { primary: string; secondary: string; accent: string; surface: string };
  /** Fotografía real autorizada (pendiente para ambas empresas). */
  photo: string | null;
}

export const holding = {
  name: "MAXAR Holding Group",
  shortName: "MAXAR",
  domain: "maxarholding.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  claim: "Construimos empresas que transforman vidas.",
  pillars: [
    { title: "Innovamos", text: "Incorporamos procesos y tecnologías que hacen más eficiente el suministro en salud." },
    { title: "Crecemos", text: "Desarrollamos compañías especializadas con capacidad de atender a la región y al país." },
    { title: "Transformamos", text: "Llevamos tecnologías de la salud a las instituciones y personas que las necesitan." },
  ],
  intro:
    "MAXAR Holding Group es la empresa matriz de compañías del sector salud con sede en Neiva, Huila. Reúne la experiencia de MAXIFARMA en tecnologías de la salud y la de D&M en dotaciones médicas y suministros, cada una con su propia identidad y especialización.",
  hq: { city: "Neiva", region: "Huila", country: "Colombia" },
} as const;

export const companies: Company[] = [
  {
    slug: "maxifarma",
    href: "/maxifarma",
    shortName: "MAXIFARMA",
    legalName: "MAXIFARMA INC SAS",
    unit: "Unidad empresarial 01",
    tagline: "Soluciones farmacéuticas que conectan calidad, oportunidad y confianza.",
    summary:
      "Comercialización, distribución y dispensación de medicamentos de alto costo, genéricos y de marca, con atención humanizada y capacidad logística nacional.",
    lines: ["Comercialización", "Distribución", "Dispensación", "Alto costo"],
    contact: {
      phones: ["3053979307", "3142061726"],
      emails: ["direccion@maxifarma.com.co", "grupofarmaceuticogfic@gmail.com"],
      whatsapp: "573053979307",
      address: { street: "Calle 15 #7-94", neighborhood: "Barrio Quirinal", city: "Neiva", region: "Huila" },
    },
    logo: { src: "/branding/maxifarma-logo.svg", width: 166, height: 158, onDark: false },
    colors: { primary: "#202656", secondary: "#172040", accent: "#F04F52", surface: "#F5F8FB" },
    photo: null,
  },
  {
    slug: "dym",
    href: "/dym",
    shortName: "D&M",
    legalName: "D&M Dotaciones Médicas y Suministros S.A.S.",
    nit: "901701662-2",
    unit: "Unidad empresarial 02",
    tagline: "Contribuimos al cuidado de la vida, inspirados en el bienestar de la humanidad.",
    summary:
      "Insumos médico-quirúrgicos, dispositivos médicos, medicamentos, limpieza y desinfección hospitalaria y equipos biomédicos para instituciones del sector salud.",
    lines: ["Insumos médico-quirúrgicos", "Dispositivos médicos", "Medicamentos", "Limpieza y desinfección", "Equipos biomédicos"],
    contact: {
      phones: ["3052251305", "3008143201"],
      emails: ["direccion@dotacionesysuministrossas.com.co"],
      whatsapp: "573052251305",
      address: { street: "Carrera 9 N.º 14-63", neighborhood: "Barrio Chapinero", city: "Neiva", region: "Huila" },
    },
    logo: { src: "/brands/dym/logo-blanco.png", width: 640, height: 240, onDark: true },
    colors: { primary: "#0C3B54", secondary: "#1E9CD7", accent: "#8FBE3F", surface: "#F3F7F9" },
    photo: null,
  },
];

export const companyBySlug = (slug: CompanySlug) => companies.find((c) => c.slug === slug)!;
export const companyAddress = (c: Company) =>
  `${c.contact.address.street}, ${c.contact.address.neighborhood}, ${c.contact.address.city}, ${c.contact.address.region}, Colombia`;
