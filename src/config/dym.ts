/**
 * Contenido de D&M Dotaciones Médicas y Suministros S.A.S.
 * Fuente única: «Brochure DyM FINAL 6.pdf» (Portafolio de productos y
 * servicios, vigencia agosto de 2026). No agregar datos que no estén allí.
 */
import type { DymLine } from "@/server/leads/schema";

export const dymNav = [
  { label: "Inicio", href: "/dym" },
  { label: "Quiénes somos", href: "/dym/nosotros" },
  { label: "Portafolio", href: "/dym/portafolio" },
  { label: "Clientes y marcas", href: "/dym/clientes" },
  { label: "Contacto", href: "/dym/contacto" },
];

export const dym = {
  concept: "Contribuimos al cuidado de la vida, inspirados en el bienestar de la humanidad.",
  intro:
    "Insumos médico-quirúrgicos, dispositivos médicos, medicamentos y productos de limpieza y desinfección para instituciones del sector salud.",
  about:
    "Somos una empresa huilense consciente de la necesidad de brindar un servicio de calidad, donde la oportunidad, la accesibilidad y el bienestar de nuestros clientes y usuarios son la prioridad. Contamos con una infraestructura en condiciones idóneas, un talento humano calificado y la logística necesaria para responder a los requerimientos de acuerdo con la demanda existente.",
  priority: "La oportunidad, la accesibilidad y el bienestar de nuestros clientes y usuarios son la prioridad.",
  closing: "Gracias por adquirir nuestros productos. Esperamos que su experiencia con nosotros sea extraordinaria.",
  portfolioPdf: { url: "/brands/dym/portafolio-dym-2026.pdf", label: "Portafolio D&M (PDF, vigencia agosto de 2026)", sizeKb: 465 },
  ciiu: [
    { code: "G4645", label: "Actividad principal" },
    { code: "G4773", label: "Actividad secundaria" },
    { code: "G4659 · M7020", label: "Otras actividades" },
  ],
  capacities: [
    { title: "Infraestructura", text: "Condiciones idóneas de almacenamiento y operación." },
    { title: "Talento humano", text: "Personal calificado en cada área de la compañía." },
    { title: "Logística", text: "Capacidad de respuesta según la demanda existente." },
  ],
  values: [
    { title: "Trabajo en equipo", text: "Comunicación, coordinación, complementariedad, confianza y compromiso para la retroalimentación diaria de nuestro equipo." },
    { title: "Integralidad", text: "Conjunto articulado y continuo de acciones y servicios preventivos, curativos, individuales y colectivos de nuestro personal." },
    { title: "Honestidad", text: "Decencia, dignidad, sinceridad, justicia, rectitud y honradez en la forma de ser y de actuar del personal de nuestra compañía." },
    { title: "Servicio", text: "Orientación en todos los procesos y áreas, desde la venta hasta la posventa, siempre atentos y dispuestos a resolver inquietudes." },
  ],
  improvement: [
    { title: "Mejora continua", text: "Nuestros procesos y la gestión de desarrollo nos permiten cumplir altos estándares de calidad." },
    { title: "Nuevas tecnologías", text: "Agregan valor a la empresa y aseguran la efectividad de la operación." },
  ],
};

export interface DymLineContent {
  key: DymLine;
  code: string;
  title: string;
  short: string;
  description: string;
  products?: string[];
  features?: { title: string; text: string }[];
  brands?: string[];
  brandsNote?: string;
  specialties?: string[];
  certifications?: { code: string; name: string }[];
  note?: string;
  commitment?: string;
}

export const dymLines: DymLineContent[] = [
  {
    key: "insumos",
    code: "L1",
    title: "Insumos médico-quirúrgicos",
    short: "Cánulas, guantes, gasas, jeringas y más.",
    description:
      "Manejamos los insumos médicos necesarios para procedimientos de atención y control de pacientes, con aliados y marcas reconocidas que respaldan la prestación de los servicios de salud de nuestros clientes.",
    products: ["Cánulas", "Guantes", "Gasas", "Jeringas", "Apósitos", "Catéteres", "Vendajes", "Y más"],
    brands: ["Leukoplast", "Johnson", "Vital Medic", "Precision", "Cureband", "Eterna", "Protex", "Alfa Safe", "Nipro"],
    brandsNote: "Las marcas se muestran como respaldo comercial y no implican alianza exclusiva ni patrocinio.",
  },
  {
    key: "dispositivos",
    code: "L2",
    title: "Dispositivos médicos",
    short: "Nacionales e importados, con alianzas comerciales.",
    description:
      "Suministramos dispositivos médicos nacionales e importados del mercado actual. Nuestras alianzas comerciales permiten respaldar cada producto suministrado y su adecuada distribución.",
    features: [
      { title: "Nacionales e importados", text: "Acceso a referencias del mercado local e internacional según el requerimiento." },
      { title: "Alianzas comerciales", text: "Cada producto cuenta con respaldo documental de sus titulares." },
      { title: "Distribución adecuada", text: "Logística dimensionada para la prestación oportuna del servicio." },
      { title: "Amplio surtido", text: "Cánulas, catéteres, jeringas, instrumental quirúrgico, apósitos y más." },
    ],
    commitment: "Respaldo de cada producto y distribución adecuada para la prestación del servicio.",
  },
  {
    key: "medicamentos",
    code: "L3",
    title: "Medicamentos",
    short: "Comerciales, genéricos, institucionales y de alto costo.",
    description:
      "Suministramos medicamentos de uso comercial e institucional, así como medicamentos de alto costo, a un precio racional y asequible, certificando su procedencia y su entrega oportuna.",
    features: [
      { title: "Comerciales", text: "Referencias de uso comercial e institucional recurrente." },
      { title: "Genéricos", text: "Alternativas de precio racional y asequible." },
      { title: "Alto costo", text: "Manejo de patologías de alta complejidad." },
    ],
    specialties: ["Reumatológicas", "Oncológicas", "Huérfanas", "Hematológicas", "Otras"],
    note:
      "Este documento describe disponibilidad, cobertura y condiciones de servicio. No contiene indicaciones terapéuticas, recomendaciones de uso ni afirmaciones de eficacia: consulte el registro sanitario y la información del titular.",
  },
  {
    key: "limpieza",
    code: "L4",
    title: "Limpieza y desinfección hospitalaria",
    short: "Asepsia del sector salud y productos aliados certificados.",
    description:
      "Hemos consolidado productos aliados de calidad para la limpieza y desinfección del sector salud: productos que cuidan el medio ambiente y cumplen la exigente función de asepsia hospitalaria.",
    features: [
      { title: "Asepsia hospitalaria", text: "Productos formulados para las exigencias del sector salud." },
      { title: "Cuidado del medio ambiente", text: "Referencias que reducen el impacto ambiental de la operación." },
    ],
    certifications: [
      { code: "EPA", name: "Environmental Protection Agency — EE. UU." },
      { code: "FDA", name: "Food and Drug Administration — EE. UU." },
      { code: "OHSAS", name: "Occupational Health & Safety Advisory Services" },
    ],
    note: "Certificaciones declaradas por los fabricantes de los productos aliados; soporte documental disponible por referencia.",
  },
  {
    key: "biomedicos",
    code: "L5",
    title: "Equipos biomédicos",
    short: "Comercialización, mantenimiento y calibración.",
    description: "Comercialización, mantenimiento y calibración de equipos biomédicos para instituciones del sector salud.",
    features: [
      { title: "Comercialización", text: "Suministro de equipos biomédicos según el requerimiento de la institución." },
      { title: "Mantenimiento", text: "Servicio de mantenimiento de equipos biomédicos." },
      { title: "Calibración", text: "Servicio de calibración de equipos biomédicos." },
    ],
  },
];

export interface DymClient {
  name: string;
  city: string;
  logo: string | null;
}

/** Instituciones del brochure. Logo solo cuando el brochure incluye el logotipo auténtico. */
export const dymClients: DymClient[] = [
  { name: "E.S.E. Carmen Emilia Ospina", city: "Neiva", logo: "/brands/dym/clientes/ese-carmen-emilia-ospina.png" },
  { name: "Hospital Universitario Hernando Moncaleano Perdomo", city: "Neiva", logo: "/brands/dym/clientes/hospital-universitario-hernando-moncaleano.png" },
  { name: "Hospital Universitario San Antonio de Padua", city: "La Plata", logo: "/brands/dym/clientes/hospital-san-antonio-de-padua.png" },
  { name: "E.S.E. María Auxiliadora", city: "Garzón", logo: "/brands/dym/clientes/ese-maria-auxiliadora.png" },
  { name: "E.S.E. San Carlos", city: "Aipe", logo: "/brands/dym/clientes/ese-san-carlos.png" },
  { name: "Hospital Local Municipal de Hobo", city: "Hobo", logo: null },
  { name: "E.S.E. Hospital del Rosario", city: "Campoalegre", logo: "/brands/dym/clientes/ese-hospital-del-rosario.png" },
  { name: "E.S.E. Nuestra Señora del Carmen", city: "Santa María", logo: null },
  { name: "E.S.E. San Francisco de Asís", city: "Palermo", logo: null },
  { name: "E.S.E. Hospital Departamental San Antonio", city: "Pitalito", logo: "/brands/dym/clientes/ese-hospital-departamental-san-antonio-pitalito.png" },
  { name: "EMCOSALUD · Cooperativa de Servicios de Salud", city: "Huila", logo: "/brands/dym/clientes/emcosalud.png" },
  { name: "Oftalmoláser", city: "Neiva", logo: "/brands/dym/clientes/oftalmolaser.png" },
];

export const dymClientsNote = "Las marcas e instituciones se mencionan como respaldo comercial y no implican alianza exclusiva, patrocinio ni representación.";
