/**
 * Contenido institucional de Fase 1. Redactado a partir del brochure; los textos
 * son propuestas de comunicación y deben validarse con MAXIFARMA. En Fase 2 se
 * migran a `cms_pages` para edición desde /admin.
 *
 * Reglas: sin cifras, certificaciones, alianzas ni afirmaciones clínicas.
 */

export type IconName =
  | "Handshake"
  | "Truck"
  | "Pill"
  | "Route"
  | "Building2"
  | "PackageCheck"
  | "Ribbon"
  | "Bone"
  | "Dna"
  | "Droplet"
  | "Wind"
  | "Stethoscope";

export interface Solution {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  intro: string;
  scope: string[];
  commitments: { title: string; text: string }[];
  audience: string[];
}

export const solutions: Solution[] = [
  {
    slug: "comercializacion",
    title: "Comercialización",
    icon: "Handshake",
    summary:
      "Comercialización de medicamentos de alto costo, genéricos y de marca para instituciones del sector salud.",
    intro:
      "Desde 2016 MAXIFARMA comercializa tecnologías de la salud con un enfoque de atención cercana: acompañamos a cada institución desde la solicitud hasta la posventa.",
    scope: [
      "Atención de solicitudes y cotizaciones institucionales.",
      "Portafolio de medicamentos de alto costo, genéricos y de marca.",
      "Asesoría comercial de venta y posventa.",
      "Condiciones comerciales definidas por cada relación institucional.",
    ],
    commitments: [
      { title: "Orientación al cliente", text: "Un interlocutor comercial que conoce las necesidades de su institución." },
      { title: "Precios razonables", text: "Condiciones comerciales transparentes y documentadas en cada cotización." },
      { title: "Atención posventa", text: "Seguimiento después de la entrega para resolver novedades." },
    ],
    audience: ["IPS y clínicas", "Instituciones de salud", "Compradores corporativos"],
  },
  {
    slug: "distribucion",
    title: "Distribución",
    icon: "Truck",
    summary: "Distribución farmacéutica con presencia y capacidad de alcance nacional.",
    intro:
      "Desde 2019 integramos la distribución y la logística a nuestra operación para llevar los productos a donde las instituciones los necesitan, conservando sus condiciones.",
    scope: [
      "Planeación de despachos según la solicitud institucional.",
      "Coordinación logística con alcance nacional.",
      "Gestión de condiciones de conservación definidas por el fabricante.",
      "Trazabilidad documental de cada despacho.",
    ],
    commitments: [
      { title: "Despacho ágil", text: "Procesos internos organizados para responder con oportunidad." },
      { title: "Condiciones controladas", text: "El transporte respeta las condiciones exigidas para cada producto." },
      { title: "Información del despacho", text: "Comunicación del estado de la entrega con la institución." },
    ],
    audience: ["Instituciones de salud", "Clínicas y hospitales", "Gestores farmacéuticos"],
  },
  {
    slug: "dispensacion",
    title: "Dispensación",
    icon: "Pill",
    summary: "Servicio de dispensación con atención humanizada, oportuna y de calidad.",
    intro:
      "Desde 2022 MAXIFARMA presta servicios de dispensación, con personal farmacéutico y procesos orientados a una atención humana y respetuosa.",
    scope: [
      "Dispensación bajo la dirección técnica del servicio farmacéutico.",
      "Verificación de los requisitos de cada entrega.",
      "Orientación al usuario sobre el proceso de entrega.",
      "Registro y trazabilidad de la dispensación.",
    ],
    commitments: [
      { title: "Atención humanizada", text: "Cada usuario es atendido con respeto y claridad." },
      { title: "Oportunidad", text: "Procesos diseñados para evitar demoras innecesarias." },
      { title: "Responsabilidad técnica", text: "Las decisiones farmacéuticas las toma personal autorizado." },
    ],
    audience: ["Instituciones con servicios contratados", "Usuarios de programas institucionales"],
  },
  {
    slug: "logistica-farmaceutica",
    title: "Logística farmacéutica",
    icon: "Route",
    summary: "Gestión de inventarios, lotes, vencimientos y despachos con trazabilidad.",
    intro:
      "La logística farmacéutica exige control de cada unidad: lote, vencimiento y condiciones de almacenamiento. Organizamos nuestra operación alrededor de esos controles.",
    scope: [
      "Control de inventario por lote y fecha de vencimiento.",
      "Salida prioritaria de lo que vence primero (FEFO) cuando corresponde.",
      "Bloqueo de producto vencido o en cuarentena.",
      "Registro de movimientos de inventario.",
    ],
    commitments: [
      { title: "Trazabilidad", text: "Cada movimiento queda registrado con responsable y fecha." },
      { title: "Control de vencimientos", text: "Seguimiento de fechas para evitar despachos no conformes." },
      { title: "Conservación", text: "Almacenamiento conforme a las condiciones de cada producto." },
    ],
    audience: ["Instituciones de salud", "Aliados logísticos"],
  },
  {
    slug: "atencion-institucional",
    title: "Atención institucional",
    icon: "Building2",
    summary: "Relación comercial dedicada para IPS, clínicas y compradores empresariales.",
    intro:
      "Las instituciones requieren interlocutores claros, documentación ordenada y respuestas oportunas. Nuestra atención institucional está pensada para eso.",
    scope: [
      "Registro y validación de organizaciones.",
      "Solicitudes de cotización con seguimiento.",
      "Asesor comercial asignado.",
      "Condiciones comerciales por institución.",
    ],
    commitments: [
      { title: "Interlocutor asignado", text: "Un asesor que acompaña las solicitudes de su organización." },
      { title: "Documentación clara", text: "Cotizaciones con vigencia, cantidades y condiciones explícitas." },
      { title: "Seguimiento", text: "Estado de cada solicitud desde la cotización hasta la entrega." },
    ],
    audience: ["IPS", "Clínicas", "Compradores corporativos", "Especialistas"],
  },
  {
    slug: "suministro-especializado",
    title: "Suministro especializado",
    icon: "PackageCheck",
    summary: "Suministro de medicamentos de alto costo y para el manejo integral de enfermedades.",
    intro:
      "Desde 2025 fortalecemos el suministro de medicamentos para el manejo integral de enfermedades, con especial atención a productos de alto costo.",
    scope: [
      "Gestión de solicitudes de medicamentos de alto costo.",
      "Coordinación con la institución tratante.",
      "Condiciones logísticas especiales cuando el producto lo exige.",
      "Acompañamiento comercial durante todo el suministro.",
    ],
    commitments: [
      { title: "Confiabilidad", text: "Procesos documentados para productos que no admiten errores." },
      { title: "Coordinación", text: "Comunicación directa con la institución durante el suministro." },
      { title: "Cumplimiento", text: "Cada suministro sujeto a la normativa sanitaria vigente." },
    ],
    audience: ["Instituciones con pacientes de alto costo", "Programas institucionales"],
  },
];

export interface Specialty {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  body: string[];
}

const specialtyBody = (area: string) => [
  `MAXIFARMA gestiona la comercialización, distribución y dispensación de tecnologías de la salud relacionadas con ${area}, en coordinación con las instituciones y profesionales tratantes.`,
  "Nuestro rol es de suministro y servicio farmacéutico: la indicación, prescripción y seguimiento clínico corresponden exclusivamente al profesional de la salud.",
  "Las instituciones pueden solicitar información sobre disponibilidad y condiciones comerciales a través de nuestro canal institucional.",
];

export const specialties: Specialty[] = [
  {
    slug: "oncologia",
    title: "Oncología",
    icon: "Ribbon",
    summary: "Suministro de tecnologías de la salud para servicios oncológicos.",
    body: specialtyBody("oncología"),
  },
  {
    slug: "reumatologia",
    title: "Reumatología",
    icon: "Bone",
    summary: "Atención institucional para servicios de reumatología.",
    body: specialtyBody("reumatología"),
  },
  {
    slug: "enfermedades-huerfanas",
    title: "Enfermedades huérfanas",
    icon: "Dna",
    summary: "Gestión de suministro para enfermedades huérfanas.",
    body: specialtyBody("enfermedades huérfanas"),
  },
  {
    slug: "hematologia",
    title: "Hematología",
    icon: "Droplet",
    summary: "Suministro para servicios de hematología.",
    body: specialtyBody("hematología"),
  },
  {
    slug: "enfermedades-respiratorias",
    title: "Enfermedades respiratorias",
    icon: "Wind",
    summary: "Atención institucional en el área respiratoria.",
    body: specialtyBody("enfermedades respiratorias"),
  },
  {
    slug: "otras-especialidades",
    title: "Otras especialidades",
    icon: "Stethoscope",
    summary: "Consulte por otras áreas a través del canal institucional.",
    body: [
      "Además de nuestras áreas principales, atendemos solicitudes institucionales de otras especialidades médicas.",
      "Cada solicitud se evalúa según disponibilidad, requisitos regulatorios y condiciones logísticas del producto.",
      "La indicación, prescripción y seguimiento clínico corresponden exclusivamente al profesional de la salud.",
    ],
  },
];

export const timeline = [
  { year: 2016, title: "Comercialización", text: "Inicio de operaciones como comercializadora de tecnologías de la salud." },
  { year: 2019, title: "Distribución y logística", text: "Integración de la distribución y la logística a la operación." },
  { year: 2022, title: "Dispensación", text: "Inicio de servicios de dispensación." },
  { year: 2025, title: "Manejo integral", text: "Medicamentos para el manejo integral de enfermedades." },
] as const;

export const values = [
  { title: "Valentía", text: "Asumimos retos con determinación para responder a las instituciones." },
  { title: "Respeto", text: "Tratamos a cada persona e institución con consideración y cuidado." },
  { title: "Responsabilidad", text: "Cumplimos lo que prometemos y respondemos por cada proceso." },
  { title: "Integridad", text: "Actuamos con transparencia y apego a la normativa." },
] as const;

export const differentiators = [
  { title: "Catálogo amplio", text: "Medicamentos de alto costo, genéricos y de marca." },
  { title: "Orientación al cliente", text: "Atención cercana de venta y posventa." },
  { title: "Servicio oportuno", text: "Procesos organizados para responder a tiempo." },
  { title: "Despacho ágil", text: "Logística con capacidad de alcance nacional." },
  { title: "Precios razonables", text: "Condiciones comerciales claras y documentadas." },
  { title: "Confiabilidad", text: "Procesos y trazabilidad en cada etapa." },
] as const;

export const teamAreas = [
  "Gerencia",
  "Dirección ejecutiva",
  "Dirección técnica / Regencia",
  "Farmacia",
  "Calidad",
  "Operación logística",
  "Finanzas",
  "Marketing",
  "Servicios",
  "Asesoría jurídica",
  "Revisoría fiscal",
] as const;

export const mission =
  "Proveer tecnologías de la salud mediante la comercialización, distribución y dispensación de medicamentos de alto costo, genéricos y de marca, con una atención humanizada, oportuna y de calidad.";

export const vision =
  "En 2028 aspiramos a ser una empresa reconocida en el sector farmacéutico por la calidad de su servicio y por estrategias sostenibles de crecimiento.";
