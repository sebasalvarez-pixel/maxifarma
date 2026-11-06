import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isStaff, permissionsFor, permissionsSql } from "@/domain/rbac";

describe("rbac", () => {
  it("la migración SQL de permisos está sincronizada con rbac.ts", () => {
    const file = readFileSync("supabase/migrations/20261106000300_permissions.sql", "utf8");
    expect(file).toBe(permissionsSql());
  });
  it("reglas clave del prompt", () => {
    expect(permissionsFor(["marketing"]).has("recetas.ver")).toBe(false);
    expect(permissionsFor(["finanzas"]).has("productos.aprobar_sanitario")).toBe(false);
    expect(permissionsFor(["inventario_logistica"]).has("usuarios.gestionar")).toBe(false);
    expect(permissionsFor(["administrador"]).has("usuarios.gestionar")).toBe(false);
    expect(permissionsFor(["superadmin"]).has("usuarios.gestionar")).toBe(true);
    expect(isStaff(["cliente", "comprador_b2b"])).toBe(false);
  });
});
