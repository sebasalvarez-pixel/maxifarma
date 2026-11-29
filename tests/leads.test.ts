import { describe, expect, it } from "vitest";
import { composeQuote, dymQuoteSchema, maxarContactSchema, todayBogota } from "@/server/leads/schema";
import { as, freshDb } from "./db/helpers";

const today = "2026-11-29";
const quote = {
  organization: "E.S.E. Prueba", nit: "", name: "Ana Gómez", role: "Compras", email: "ANA@ese.co", phone: "3001234567",
  city: "Neiva", lines: ["insumos"], items: [{ reference: "Gasas 7,5 x 7,5 cm", quantity: "10", unit: "cajas" }],
  requiredDate: "2026-12-15", notes: "", consent: "on",
};

describe("cotización D&M", () => {
  it("acepta una solicitud válida y convierte cantidades a enteros", () => {
    const r = dymQuoteSchema(today).safeParse(quote);
    expect(r.success).toBe(true);
    expect(r.success && r.data.items[0].quantity).toBe(10);
    expect(r.success && composeQuote(r.data)).toContain("1. Gasas 7,5 x 7,5 cm — 10 cajas");
  });
  it("exige línea, referencias, fecha futura y consentimiento", () => {
    const r = dymQuoteSchema(today).safeParse({ ...quote, lines: [], items: [], requiredDate: "2026-01-01", consent: "" });
    const paths = r.error?.issues.map((i) => i.path[0]);
    expect(paths).toEqual(expect.arrayContaining(["lines", "items", "requiredDate", "consent"]));
  });
  it("rechaza cantidades no enteras o líneas inexistentes", () => {
    expect(dymQuoteSchema(today).safeParse({ ...quote, items: [{ reference: "X ref", quantity: "1.5", unit: "" }] }).success).toBe(false);
    expect(dymQuoteSchema(today).safeParse({ ...quote, lines: ["armas"] }).success).toBe(false);
  });
  it("calcula la fecha de hoy en Colombia", () => {
    expect(todayBogota(new Date("2026-11-30T03:00:00Z"))).toBe("2026-11-29");
  });
});

describe("contacto MAXAR", () => {
  it("valida la empresa de interés", () => {
    const base = { name: "Luis Pérez", email: "l@x.co", phone: "", organization: "", message: "Quisiera información del grupo.", consent: "on" };
    expect(maxarContactSchema.safeParse({ ...base, interest: "dym" }).success).toBe(true);
    expect(maxarContactSchema.safeParse({ ...base, interest: "otra" }).success).toBe(false);
  });
});

describe("solicitudes por empresa (RLS)", () => {
  it("un anónimo registra una cotización de D&M con detalles; no puede usar una empresa inexistente", async () => {
    const db = await freshDb();
    await as(db, null, "insert into public.contact_requests (brand, type, name, email, message, details) values ('dym','cotizacion','Ana Gómez','a@x.co','Mensaje de prueba válido', $1::jsonb)", [
      JSON.stringify({ referencias: [{ reference: "Gasas", quantity: 10 }], fechaRequerida: "2026-12-15" }),
    ]);
    await expect(as(db, null, "insert into public.contact_requests (brand, type, name, email, message) values ('otra','contacto','Ana Gómez','a@x.co','Mensaje de prueba válido')")).rejects.toThrow();
    const n = await as<{ title: string }>(db, "00000000-0000-4000-8000-000000000003", "select title from public.notifications");
    expect(n.some((x) => x.title.includes("D&M"))).toBe(true);
  }, 60_000);
});
