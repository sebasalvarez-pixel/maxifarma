import { z } from "zod";

export const DYM_LINES = {
  insumos: "Insumos médico-quirúrgicos",
  dispositivos: "Dispositivos médicos",
  medicamentos: "Medicamentos",
  limpieza: "Limpieza y desinfección hospitalaria",
  biomedicos: "Equipos biomédicos (comercialización, mantenimiento y calibración)",
} as const;
export type DymLine = keyof typeof DYM_LINES;

const phone = z.string().trim().regex(/^\+?[\d\s()-]{7,20}$/, "Ingrese un teléfono válido.");
const email = z.string().trim().toLowerCase().pipe(z.email("Ingrese un correo electrónico válido."));
const consent = z.literal("on", { error: "Debe autorizar el tratamiento de datos para enviar la solicitud." });

/** Contacto del portal MAXAR. */
export const maxarContactSchema = z.object({
  name: z.string().trim().min(3, "Ingrese su nombre completo.").max(120),
  email,
  phone: phone.or(z.literal("")),
  organization: z.string().trim().max(160),
  interest: z.enum(["maxar", "maxifarma", "dym"], { error: "Seleccione una opción." }),
  message: z.string().trim().min(10, "Cuéntenos su solicitud (mínimo 10 caracteres).").max(3000),
  consent,
});

export const quoteItemSchema = z.object({
  reference: z.string().trim().min(2, "Describa la referencia.").max(200),
  quantity: z.coerce.number({ error: "Cantidad inválida." }).int("Use números enteros.").min(1, "Mínimo 1.").max(1_000_000),
  unit: z.string().trim().max(30),
});

/** Cotización institucional de D&M (sin datos clínicos ni de pacientes). */
export const dymQuoteSchema = (today: string) =>
  z.object({
    organization: z.string().trim().min(2, "Ingrese la institución o empresa.").max(160),
    nit: z.string().trim().regex(/^\d{8,10}(-?\d)?$/, "NIT inválido, por ejemplo 900123456-7.").or(z.literal("")),
    name: z.string().trim().min(3, "Ingrese el nombre de contacto.").max(120),
    role: z.string().trim().max(80),
    email,
    phone,
    city: z.string().trim().min(2, "Ingrese la ciudad de entrega.").max(80),
    lines: z.array(z.enum(Object.keys(DYM_LINES) as [DymLine, ...DymLine[]])).min(1, "Seleccione al menos una línea."),
    items: z.array(quoteItemSchema).min(1, "Agregue al menos una referencia.").max(30, "Máximo 30 referencias por solicitud."),
    requiredDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Seleccione la fecha requerida.")
      .refine((d) => d >= today, "La fecha debe ser hoy o posterior."),
    notes: z.string().trim().max(2000),
    consent,
  });

export type DymQuote = z.infer<ReturnType<typeof dymQuoteSchema>>;

export function composeQuote(q: DymQuote) {
  return [
    `Institución: ${q.organization}${q.nit ? ` (NIT ${q.nit})` : ""}`,
    `Contacto: ${q.name}${q.role ? `, ${q.role}` : ""} — ${q.email} — ${q.phone}`,
    `Ciudad de entrega: ${q.city}`,
    `Fecha requerida: ${q.requiredDate}`,
    `Líneas: ${q.lines.map((l) => DYM_LINES[l]).join("; ")}`,
    "",
    "Referencias:",
    ...q.items.map((i, n) => `${n + 1}. ${i.reference} — ${i.quantity}${i.unit ? ` ${i.unit}` : ""}`),
    ...(q.notes ? ["", `Observaciones: ${q.notes}`] : []),
  ].join("\n");
}

/** Fecha de hoy en Colombia (AAAA-MM-DD). */
export const todayBogota = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: "America/Bogota" });

export const PQRS_TYPES = {
  peticion: "Petición",
  queja: "Queja",
  reclamo: "Reclamo",
  sugerencia: "Sugerencia",
  felicitacion: "Felicitación",
} as const;
export type PqrsType = keyof typeof PQRS_TYPES;

export const ETHICS_CATEGORIES = {
  conflicto: "Conflicto de interés",
  fraude: "Fraude o corrupción",
  acoso: "Acoso o maltrato laboral",
  normativa: "Incumplimiento de normas o políticas",
  otro: "Otro",
} as const;
export type EthicsCategory = keyof typeof ETHICS_CATEGORIES;

const brand = z.enum(["maxar", "maxifarma", "dym"], { error: "Seleccione la empresa." });

export const pqrsSchema = z.object({
  kind: z.enum(Object.keys(PQRS_TYPES) as [PqrsType, ...PqrsType[]], { error: "Seleccione el tipo." }),
  brand,
  name: z.string().trim().min(3, "Ingrese su nombre completo.").max(120),
  email,
  phone: phone.or(z.literal("")),
  message: z.string().trim().min(10, "Describa su solicitud (mínimo 10 caracteres).").max(3000),
  consent,
});

/** Reporte ético: anónimo por defecto; si se identifica, nombre y correo son obligatorios. */
export const ethicsSchema = z
  .object({
    brand,
    category: z.enum(Object.keys(ETHICS_CATEGORIES) as [EthicsCategory, ...EthicsCategory[]], { error: "Seleccione la categoría." }),
    message: z.string().trim().min(20, "Describa los hechos (mínimo 20 caracteres).").max(4000),
    anonymous: z.boolean(),
    name: z.string().trim().max(120),
    email: z.string().trim().toLowerCase().max(160),
    consent: z.string(),
  })
  .superRefine((v, ctx) => {
    if (v.anonymous) return;
    if (v.name.length < 3) ctx.addIssue({ code: "custom", path: ["name"], message: "Ingrese su nombre o marque «Reportar de forma anónima»." });
    if (!z.email().safeParse(v.email).success) ctx.addIssue({ code: "custom", path: ["email"], message: "Ingrese un correo válido." });
    if (v.consent !== "on") ctx.addIssue({ code: "custom", path: ["consent"], message: "Debe autorizar el tratamiento de sus datos." });
  });
