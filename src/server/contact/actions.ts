"use server";

import { headers } from "next/headers";
import { getSiteSettings } from "@/server/settings";
import { mailtoUrl, whatsappUrl } from "@/lib/links";
import { rateLimit } from "@/server/rate-limit";
import { REQUEST_TYPES, composeMessage, contactSchema, looksLikeSpam, type ContactField } from "./schema";
import { deliverContactRequest } from "./deliver";
import { anon, isDatabaseAvailable } from "@/server/db";

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<ContactField, string>>; values: Record<string, string> }
  | { status: "sent" }
  | { status: "fallback"; whatsapp: string; mailto: string; reason: "not_configured" | "provider_error" }
  | { status: "blocked"; message: string };

const FIELDS = ["type", "name", "email", "phone", "organization", "nit", "city", "message", "consent"] as const;

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";

  if (looksLikeSpam(formData.get("website") as string | null, formData.get("startedAt") as string | null)) {
    // Respuesta neutra para no dar pistas a bots.
    return { status: "blocked", message: "No pudimos procesar el envío. Intente de nuevo en unos segundos." };
  }
  const rl = rateLimit(`contact:${ip}`);
  if (!rl.ok) {
    return { status: "blocked", message: "Ha enviado varias solicitudes seguidas. Intente nuevamente en unos minutos." };
  }

  const raw = Object.fromEntries(FIELDS.map((f) => [f, (formData.get(f) as string | null) ?? ""]));
  if (!raw.consent) delete raw.consent;
  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    const errors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0] as ContactField;
      if (k && !errors[k]) errors[k] = issue.message;
    }
    const { consent: _c, ...values } = raw;
    void _c;
    return { status: "invalid", errors, values };
  }

  // 1) Persistencia (RLS: anónimo solo puede insertar en estado "nuevo").
  let stored = false;
  if (isDatabaseAvailable()) {
    try {
      const d = parsed.data;
      await anon((tx) =>
        tx.query(
          "insert into public.contact_requests (type, name, email, phone, organization, nit, city, message) values ($1,$2,$3,$4,$5,$6,$7,$8)",
          [d.type, d.name, d.email, d.phone || null, d.organization || null, d.nit || null, d.city || null, d.message],
        ),
      );
      stored = true;
    } catch {
      console.error(JSON.stringify({ evt: "contact_store_failed" }));
    }
  }
  // 2) Aviso por correo si hay proveedor configurado.
  const result = await deliverContactRequest(parsed.data);
  if (stored || result.delivered) return { status: "sent" };

  const body = composeMessage(parsed.data);
  const { contact } = await getSiteSettings();
  return {
    status: "fallback",
    reason: result.reason,
    whatsapp: whatsappUrl(body, contact.whatsapp),
    mailto: mailtoUrl(contact.emails[0], `${REQUEST_TYPES[parsed.data.type]} — ${parsed.data.organization || parsed.data.name}`, body),
  };
}
