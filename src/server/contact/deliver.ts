import "server-only";
import { REQUEST_TYPES, composeMessage, type ContactInput } from "./schema";

export type DeliveryResult = { delivered: true; channel: "email" } | { delivered: false; reason: "not_configured" | "provider_error" };

/**
 * Entrega de solicitudes.
 * - Fase 1: correo transaccional vía API REST de Resend SI existen RESEND_API_KEY,
 *   CONTACT_INBOX y CONTACT_FROM (dominio verificado). Sin claves no se simula
 *   nada: se informa "not_configured" y la interfaz ofrece WhatsApp/correo directo.
 * - Fase 2: además se persiste en `contact_requests` (Supabase) con auditoría.
 */
export async function deliverContactRequest(v: ContactInput): Promise<DeliveryResult> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_INBOX;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return { delivered: false, reason: "not_configured" };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: v.email,
        subject: `[Web] ${REQUEST_TYPES[v.type]} — ${v.organization || v.name}`,
        text: composeMessage(v),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      // Sin PII en logs: solo el estado HTTP.
      console.error(JSON.stringify({ evt: "contact_delivery_failed", status: res.status }));
      return { delivered: false, reason: "provider_error" };
    }
    return { delivered: true, channel: "email" };
  } catch {
    console.error(JSON.stringify({ evt: "contact_delivery_failed", status: "network" }));
    return { delivered: false, reason: "provider_error" };
  }
}
