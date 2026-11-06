import { describe, expect, it } from "vitest";
import { canDisplay, isPromotable, type ProductCompliance } from "@/domain/compliance";

const pub: ProductCompliance = { regulatoryClass: "VENTA_LIBRE", reviewState: "publicado", hasValidSanitaryRegistration: true };
const off = { publicChannelEnabled: false, isApprovedInstitution: false };
const on = { publicChannelEnabled: true, isApprovedInstitution: false };
const inst = { publicChannelEnabled: false, isApprovedInstitution: true };

describe("canDisplay (denegar por defecto)", () => {
  it("sin clasificación nunca se muestra", () => {
    expect(canDisplay({ ...pub, regulatoryClass: null }, "publico", on)).toBe(false);
  });
  it("sin aprobación o sin registro no se muestra", () => {
    expect(canDisplay({ ...pub, reviewState: "aprobado" }, "publico", on)).toBe(false);
    expect(canDisplay({ ...pub, hasValidSanitaryRegistration: false }, "publico", on)).toBe(false);
  });
  it("venta libre requiere canal público habilitado", () => {
    expect(canDisplay(pub, "publico", off)).toBe(false);
    expect(canDisplay(pub, "publico", on)).toBe(true);
  });
  it("fórmula médica nunca en canal público general ni promocional", () => {
    const rx = { ...pub, regulatoryClass: "FORMULA_MEDICA" as const };
    expect(canDisplay(rx, "publico", on)).toBe(false);
    expect(canDisplay(rx, "promocional", on)).toBe(false);
    expect(canDisplay(rx, "busqueda_especifica", on)).toBe(true);
    expect(canDisplay(rx, "busqueda_especifica", off)).toBe(false);
  });
  it("institucional solo para organizaciones aprobadas", () => {
    const i = { ...pub, regulatoryClass: "INSTITUCIONAL" as const };
    expect(canDisplay(i, "publico", on)).toBe(false);
    expect(canDisplay(i, "institucional", off)).toBe(false);
    expect(canDisplay(i, "institucional", inst)).toBe(true);
  });
  it("control especial y no publicable se bloquean en todo canal", () => {
    for (const c of ["CONTROL_ESPECIAL", "NO_PUBLICABLE"] as const) {
      for (const ch of ["publico", "busqueda_especifica", "institucional", "promocional"] as const) {
        expect(canDisplay({ ...pub, regulatoryClass: c }, ch, { publicChannelEnabled: true, isApprovedInstitution: true })).toBe(false);
      }
    }
  });
});

describe("isPromotable", () => {
  it("solo venta libre publicada con registro", () => {
    expect(isPromotable(pub)).toBe(true);
    expect(isPromotable({ ...pub, regulatoryClass: "FORMULA_MEDICA" })).toBe(false);
  });
});
