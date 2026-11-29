/**
 * Ecosistema MAXAR Holding Group: fuente única de datos del grupo y sus empresas.
 *
 * Para incorporar una nueva empresa: añadir un objeto a `companies` (con su
 * ruta y su identidad) y crear su carpeta en src/app/<slug>. El portal, el
 * selector de empresas, el pie de página y el sitemap la incluyen solos.
 *
 * Fuentes: MAXIFARMA → brochure corporativo MAXIFARMA. D&M → «Brochure DyM
 * FINAL 6.pdf» (vigencia agosto de 2026). MAXAR → sitio actual
 * maxarholding.com (textos, logotipo, colores y fotografías).
 */

export type CompanySlug = "maxifarma" | "dym";

export interface CompanyContact {
  phones: string[];
  emails: string[];
  /** Número para WhatsApp (57 + 10 dígitos). Confirmar que la línea tenga WhatsApp. */
  whatsapp: string;
  address: { street: string; neighborhood: string; city: string; region: string };
}

export interface WhatsappService {
  label: string;
  message: string;
  /** 57 + 10 dígitos. PENDIENTE: confirmar la línea de cada servicio (hoy usan la línea general). */
  number: string;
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
  /** Líneas de WhatsApp por servicio (menú del botón flotante). */
  whatsappServices: WhatsappService[];
  /** Fotografía real (tomada de maxarholding.com). */
  photo: string | null;
}

/** Textos tomados del sitio actual maxarholding.com (consultado el 29-nov-2026). */
export const holding = {
  name: "MAXAR Holding Group",
  shortName: "MAXAR",
  domain: "maxarholding.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  claim: "Construimos empresas que transforman vidas.",
  tagline: "Innovamos. Crecemos. Transformamos.",
  intro:
    "MAXAR Holding Group impulsa compañías que llevan salud a las instituciones de Colombia: medicamentos de alto costo, dotaciones y suministros médicos, bajo una misma cultura de excelencia y responsabilidad.",
  about:
    "MAXAR Holding Group es la matriz que respalda a cada una de sus empresas. Cada compañía conserva su identidad y su especialidad; el grupo aporta gobierno corporativo, cultura y visión de largo plazo.",
  purpose:
    "Esa es la razón de ser del grupo: crear y hacer crecer compañías que generen valor real para las instituciones, las personas y la región.",
  pillars: [
    { title: "Integridad y excelencia", text: "Operamos con estándares exigentes y transparencia en cada una de nuestras unidades de negocio." },
    { title: "Innovación con propósito", text: "Incorporamos tecnología y mejores prácticas para servir mejor a las instituciones y a las personas." },
    { title: "Responsabilidad social", text: "Creemos que crecer como grupo significa generar impacto positivo en la región y el país." },
  ],
  values: [
    { title: "Integridad", text: "Actuamos con honestidad y coherencia en cada decisión y relación." },
    { title: "Innovación", text: "Buscamos mejores formas de servir, incorporando tecnología y conocimiento." },
    { title: "Excelencia", text: "Nos exigimos estándares altos en la operación de cada empresa." },
    { title: "Compromiso", text: "Respondemos con responsabilidad a las instituciones y personas que confían en nosotros." },
    { title: "Trabajo en equipo", text: "Sumamos capacidades entre unidades para lograr más juntos." },
    { title: "Responsabilidad social", text: "Generamos impacto positivo en la región y el país." },
    { title: "Orientación al cliente", text: "Ponemos las necesidades de nuestras instituciones en el centro." },
  ],
  social:
    "Entendemos el crecimiento del grupo como una oportunidad para aportar a la salud, el empleo y el desarrollo de la región. Los programas y compromisos específicos de responsabilidad social se documentarán a medida que se formalicen.",
  facts: { legalName: "MAXAR Holding Group", nature: "Grupo empresarial (matriz)", sectors: "Salud · Dotaciones y suministros médicos" },
  indicators: [
    { value: "2", label: "Empresas del grupo", detail: "Salud, dotaciones y nuevos sectores" },
    { value: "2016", label: "Trayectoria de la unidad de salud", detail: "MAXIFARMA INC SAS" },
    { value: "Nacional", label: "Cobertura", detail: "Logística oportuna en el país" },
    { value: "Neiva", label: "Sede del grupo", detail: "Huila, Colombia" },
  ],
  contact: { email: "maxifarmainc@gmail.com", hours: "Lun - Vie: 8:00 a.m. - 12:00 m. y 2:00 - 6:00 p.m." },
  hq: { city: "Neiva", region: "Huila", country: "Colombia" },
  photos: {
    hero: "/brands/maxar/fotos/equipo-interior.jpg",
    group: "/brands/maxar/fotos/equipo-directivo.jpg",
    contact: "/brands/maxar/fotos/atencion.jpg",
    people: "/brands/maxar/fotos/equipo-grupo.jpg",
    video: "/brands/maxar/video-maxar.mp4",
    videoPoster: "/brands/maxar/video-poster.jpg",
    /** Retratos destacados (elegidos por el cliente) y fotos generales del equipo. */
    team: ["/brands/maxar/fotos/equipo-01.jpg", "/brands/maxar/fotos/equipo-02.jpg"],
    general: ["/brands/maxar/fotos/equipo-interior.jpg"],
  },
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
    photo: "/brands/maxar/fotos/sede-maxifarma.jpg",
    whatsappServices: [
      { label: "Información general", message: "Hola MAXIFARMA, quisiera recibir información.", number: "573053979307" },
      { label: "Cotización institucional", message: "Hola MAXIFARMA, quisiera solicitar una cotización institucional.", number: "573053979307" },
      { label: "Dispensación y entregas", message: "Hola MAXIFARMA, tengo una consulta sobre dispensación o entregas.", number: "573053979307" },
      { label: "Posventa", message: "Hola MAXIFARMA, tengo una consulta de posventa.", number: "573053979307" },
    ],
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
    photo: "/brands/maxar/fotos/equipo-dym.jpg",
    whatsappServices: [
      { label: "Solicitar cotización", message: "Hola D&M, quisiera solicitar una cotización.", number: "573052251305" },
      { label: "Portafolio y disponibilidad", message: "Hola D&M, quisiera información sobre su portafolio y disponibilidad.", number: "573052251305" },
      { label: "Posventa", message: "Hola D&M, tengo una consulta de posventa.", number: "573052251305" },
    ],
  },
];

export const companyBySlug = (slug: CompanySlug) => companies.find((c) => c.slug === slug)!;
export const companyAddress = (c: Company) =>
  `${c.contact.address.street}, ${c.contact.address.neighborhood}, ${c.contact.address.city}, ${c.contact.address.region}, Colombia`;

/**
 * Entidad de inspección, vigilancia y control del sector salud (dato público
 * de la Superintendencia Nacional de Salud; verificar vigencia periódicamente).
 */
export const supervision = {
  entity: "Superintendencia Nacional de Salud",
  url: "https://www.supersalud.gov.co",
  phone: "+57 601 744 2000",
  email: "correointernosns@supersalud.gov.co",
  regional: { entity: "Secretaría de Salud Departamental del Huila", url: "https://www.huila.gov.co" },
};
