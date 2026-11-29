"use server";

import { headers } from "next/headers";
import { companyBySlug } from "@/config/group";
import { mailtoUrl, whatsappUrl } from "@/lib/links";
import { rateLimit } from "@/server/rate-limit";
import { looksLikeSpam } from "@/server/contact/schema";
import { anon, isDatabaseAvailable } from "@/server/db";
import { DYM_LINES, ETHICS_CATEGORIES, PQRS_TYPES, composeQuote, dymQuoteSchema, ethicsSchema, maxarContactSchema, pqrsSchema, todayBogota } from "./schema";

export type LeadState =
  | { status: "idle" }
  | { status: "invalid"; errors: Record<string, string> }
  | { status: "sent"; reference: string }
  | { status: "fallback"; whatsapp: string; mailto: string }
  | { status: "blocked"; message: string };

interface LeadRow {
  brand: "maxar" | "maxifarma" | "dym";
  type: "contacto" | "cotizacion" | "pqrs" | "etica";
  name: string;
  email: string;
  phone: string | null;
  organization: string | null;
  nit: string | null;
  city: string | null;
  message: string;
  details: Record<string, unknown>;
}

const errorsOf = (issues: { path: PropertyKey[]; message: string }[]) => {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const k = i.path.map(String).join(".");
    if (!out[k]) out[k] = i.message;
  }
  return out;
};

async function guard(fd: FormData): Promise<LeadState | null> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (looksLikeSpam(fd.get("website") as string | null, fd.get("startedAt") as string | null)) {
    return { status: "blocked", message: "No pudimos procesar el envío. Intente de nuevo en unos segundos." };
  }
  if (!rateLimit(`lead:${ip}`).ok) return { status: "blocked", message: "Ha enviado varias solicitudes seguidas. Intente nuevamente en unos minutos." };
  return null;
}

/** Guarda la solicitud (RLS: un anónimo solo puede crear en estado «nuevo»). */
async function store(row: LeadRow): Promise<string | null> {
  if (!isDatabaseAvailable()) return null;
  try {
    const ref = crypto.randomUUID();
    await anon((tx) =>
      tx.query(
        `insert into public.contact_requests (id, brand, type, name, email, phone, organization, nit, city, message, details)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11::jsonb)`,
        [ref, row.brand, row.type, row.name, row.email, row.phone, row.organization, row.nit, row.city, row.message, JSON.stringify(row.details)],
      ),
    );
    return ref.slice(0, 8).toUpperCase();
  } catch {
    console.error(JSON.stringify({ evt: "lead_store_failed", brand: row.brand }));
    return null;
  }
}

export async function submitMaxarContact(_: LeadState, fd: FormData): Promise<LeadState> {
  const blocked = await guard(fd);
  if (blocked) return blocked;
  const p = maxarContactSchema.safeParse(Object.fromEntries(["name", "email", "phone", "organization", "interest", "message", "consent"].map((k) => [k, fd.get(k) ?? ""])));
  if (!p.success) return { status: "invalid", errors: errorsOf(p.error.issues) };
  const d = p.data;
  const ref = await store({
    brand: d.interest, type: "contacto", name: d.name, email: d.email, phone: d.phone || null,
    organization: d.organization || null, nit: null, city: null, message: d.message, details: { origen: "portal-maxar" },
  });
  if (ref) return { status: "sent", reference: ref };
  const target = d.interest === "maxar" ? companyBySlug("maxifarma") : companyBySlug(d.interest);
  const body = `${d.message}\n\n${d.name} — ${d.email}${d.phone ? ` — ${d.phone}` : ""}`;
  return { status: "fallback", whatsapp: whatsappUrl(body, target.contact.whatsapp), mailto: mailtoUrl(target.contact.emails[0], "Contacto desde maxarholding.com", body) };
}

export async function submitDymQuote(_: LeadState, fd: FormData): Promise<LeadState> {
  const blocked = await guard(fd);
  if (blocked) return blocked;
  const refs = fd.getAll("item_reference").map(String);
  const qtys = fd.getAll("item_quantity").map(String);
  const units = fd.getAll("item_unit").map(String);
  const items = refs
    .map((reference, i) => ({ reference, quantity: qtys[i] ?? "", unit: units[i] ?? "" }))
    .filter((it) => it.reference.trim() || it.quantity.trim());
  const raw = {
    ...Object.fromEntries(["organization", "nit", "name", "role", "email", "phone", "city", "requiredDate", "notes", "consent"].map((k) => [k, fd.get(k) ?? ""])),
    lines: fd.getAll("lines").map(String),
    items,
  };
  const p = dymQuoteSchema(todayBogota()).safeParse(raw);
  if (!p.success) return { status: "invalid", errors: errorsOf(p.error.issues) };
  const q = p.data;
  const message = composeQuote(q);
  const ref = await store({
    brand: "dym", type: "cotizacion", name: q.name, email: q.email, phone: q.phone, organization: q.organization,
    nit: q.nit || null, city: q.city, message,
    details: { lineas: q.lines.map((l) => DYM_LINES[l]), referencias: q.items, fechaRequerida: q.requiredDate, cargo: q.role || null },
  });
  if (ref) return { status: "sent", reference: ref };
  const dym = companyBySlug("dym");
  return {
    status: "fallback",
    whatsapp: whatsappUrl(`Solicitud de cotización D&M\n\n${message}`, dym.contact.whatsapp),
    mailto: mailtoUrl(dym.contact.emails[0], `Solicitud de cotización — ${q.organization}`, message),
  };
}

export async function submitPqrs(_: LeadState, fd: FormData): Promise<LeadState> {
  const blocked = await guard(fd);
  if (blocked) return blocked;
  const p = pqrsSchema.safeParse(Object.fromEntries(["kind", "brand", "name", "email", "phone", "message", "consent"].map((k) => [k, fd.get(k) ?? ""])));
  if (!p.success) return { status: "invalid", errors: errorsOf(p.error.issues) };
  const d = p.data;
  const ref = await store({
    brand: d.brand, type: "pqrs", name: d.name, email: d.email, phone: d.phone || null, organization: null, nit: null, city: null,
    message: `[${PQRS_TYPES[d.kind]}] ${d.message}`, details: { pqrs: PQRS_TYPES[d.kind] },
  });
  if (ref) return { status: "sent", reference: ref };
  const c = companyBySlug(d.brand === "maxar" ? "maxifarma" : d.brand);
  const body = `${PQRS_TYPES[d.kind]}: ${d.message}\n\n${d.name} — ${d.email}`;
  return { status: "fallback", whatsapp: whatsappUrl(body, c.contact.whatsapp), mailto: mailtoUrl(c.contact.emails[0], `PQRS — ${PQRS_TYPES[d.kind]}`, body) };
}

/** Línea ética: se guarda solo en la base de datos (sin canales alternos que expongan al denunciante). */
export async function submitEthics(_: LeadState, fd: FormData): Promise<LeadState> {
  const blocked = await guard(fd);
  if (blocked) return blocked;
  const p = ethicsSchema.safeParse({
    brand: fd.get("brand") ?? "", category: fd.get("category") ?? "", message: fd.get("message") ?? "",
    anonymous: fd.get("anonymous") === "on", name: fd.get("name") ?? "", email: fd.get("email") ?? "", consent: fd.get("consent") ?? "",
  });
  if (!p.success) return { status: "invalid", errors: errorsOf(p.error.issues) };
  const d = p.data;
  const ref = await store({
    brand: d.brand, type: "etica", name: d.anonymous ? "Reporte anónimo" : d.name, email: d.anonymous ? "" : d.email,
    phone: null, organization: null, nit: null, city: null,
    message: d.message, details: { categoria: ETHICS_CATEGORIES[d.category], anonimo: d.anonymous },
  });
  if (ref) return { status: "sent", reference: ref };
  return { status: "blocked", message: "La línea ética aún no está conectada a la base de datos. No se envió ningún dato. Intente más tarde." };
}
