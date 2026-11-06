import { z } from "zod";

export const REQUEST_TYPES = {
  contacto: "Contacto general",
  cotizacion: "Cotización institucional",
  catalogo: "Solicitud de catálogo institucional",
  registro: "Registro de institución",
} as const;
export type RequestType = keyof typeof REQUEST_TYPES;

const trimmed = (min: number, max: number, msg: string) =>
  z.string().trim().min(min, msg).max(max, `Máximo ${max} caracteres.`);

/** NIT colombiano: 8–10 dígitos y dígito de verificación opcional (900123456-7). */
const nit = z
  .string()
  .trim()
  .regex(/^\d{8,10}(-?\d)?$/, "Ingrese un NIT válido, por ejemplo 900123456-7.")
  .or(z.literal(""));

export const contactSchema = z
  .object({
    type: z.enum(Object.keys(REQUEST_TYPES) as [RequestType, ...RequestType[]]),
    name: trimmed(3, 120, "Ingrese su nombre completo."),
    email: z.string().trim().toLowerCase().pipe(z.email("Ingrese un correo electrónico válido.")),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s()-]{7,20}$/, "Ingrese un teléfono válido.")
      .or(z.literal("")),
    organization: z.string().trim().max(160).default(""),
    nit: nit.default(""),
    city: z.string().trim().max(80).default(""),
    message: trimmed(10, 3000, "Cuéntenos su solicitud (mínimo 10 caracteres)."),
    consent: z.literal("on", { error: "Debe autorizar el tratamiento de datos para enviar la solicitud." }),
  })
  .superRefine((v, ctx) => {
    if (v.type !== "contacto" && v.organization.length < 2) {
      ctx.addIssue({ code: "custom", path: ["organization"], message: "Ingrese el nombre de la institución." });
    }
  });

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

/**
 * Antispam sin terceros: campo trampa oculto (honeypot) + tiempo mínimo de
 * diligenciamiento. Devuelve true si el envío parece automatizado.
 */
export function looksLikeSpam(honeypot: string | null, startedAt: string | null, now = Date.now()) {
  if (honeypot && honeypot.trim() !== "") return true;
  const t = Number(startedAt);
  if (!Number.isFinite(t) || t <= 0) return true;
  const elapsed = now - t;
  return elapsed < 3000 || elapsed > 1000 * 60 * 60 * 24;
}

export function composeMessage(v: ContactInput) {
  const header = [
    `Tipo: ${REQUEST_TYPES[v.type]}`,
    `Nombre: ${v.name}`,
    `Correo: ${v.email}`,
    v.phone && `Teléfono: ${v.phone}`,
    v.organization && `Institución: ${v.organization}`,
    v.nit && `NIT: ${v.nit}`,
    v.city && `Ciudad: ${v.city}`,
  ].filter(Boolean);
  return `${header.join("\n")}\n\n${v.message}`;
}
