import { describe, expect, it } from "vitest";
import { composeMessage, contactSchema, looksLikeSpam } from "@/server/contact/schema";

const valid = {
  type: "contacto",
  name: "Ana Pérez",
  email: "ANA@Ejemplo.com ",
  phone: "",
  organization: "",
  nit: "",
  city: "Neiva",
  message: "Quisiera información de sus servicios.",
  consent: "on",
};

describe("contactSchema", () => {
  it("acepta un contacto válido y normaliza el correo", () => {
    const r = contactSchema.safeParse(valid);
    expect(r.success).toBe(true);
    expect(r.success && r.data.email).toBe("ana@ejemplo.com");
  });

  it("exige consentimiento de tratamiento de datos", () => {
    const { consent: _c, ...rest } = valid;
    void _c;
    const r = contactSchema.safeParse(rest);
    expect(r.success).toBe(false);
    expect(r.error?.issues.some((i) => i.path[0] === "consent")).toBe(true);
  });

  it("exige institución en cotizaciones", () => {
    const r = contactSchema.safeParse({ ...valid, type: "cotizacion" });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0].path[0]).toBe("organization");
  });

  it("valida el formato de NIT", () => {
    expect(contactSchema.safeParse({ ...valid, type: "cotizacion", organization: "Clínica X", nit: "900123456-7" }).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, nit: "abc" }).success).toBe(false);
  });

  it("rechaza tipos de solicitud desconocidos", () => {
    expect(contactSchema.safeParse({ ...valid, type: "venta" }).success).toBe(false);
  });

  it("compone el mensaje sin campos vacíos", () => {
    const r = contactSchema.parse(valid);
    const msg = composeMessage(r);
    expect(msg).toContain("Nombre: Ana Pérez");
    expect(msg).not.toContain("NIT:");
  });
});

describe("looksLikeSpam", () => {
  const now = 1_000_000_000;
  it("detecta el honeypot", () => expect(looksLikeSpam("http://x", String(now - 10_000), now)).toBe(true));
  it("detecta envíos demasiado rápidos", () => expect(looksLikeSpam("", String(now - 1000), now)).toBe(true));
  it("detecta marca de tiempo ausente", () => expect(looksLikeSpam("", null, now)).toBe(true));
  it("acepta envíos humanos", () => expect(looksLikeSpam("", String(now - 20_000), now)).toBe(false));
});
