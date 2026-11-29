import { beforeAll, describe, expect, it } from "vitest";
import type { PGlite } from "@electric-sql/pglite";
import { as, freshDb, U } from "./helpers";

let db: PGlite;
beforeAll(async () => {
  db = await freshDb();
}, 60_000);

const contact = (status = "nuevo") =>
  ["insert into public.contact_requests (type, name, email, message, status) values ('contacto', 'Ana Pérez', 'ana@x.co', 'Mensaje de prueba suficiente', $1)", [status]] as const;

describe("migraciones", () => {
  it("crean perfiles y rol cliente al registrar usuarios", async () => {
    const r = await db.query<{ n: number }>("select count(*)::int n from public.profiles");
    expect(r.rows[0].n).toBe(5);
    const roles = await db.query<{ role: string }>("select role from public.role_assignments where user_id = $1 order by role", [U.superadmin]);
    expect(roles.rows.map((x) => x.role)).toEqual(["superadmin", "cliente"]);
  });
});

describe("permisos (has_permission)", () => {
  const can = async (sub: string, p: string) => (await as<{ ok: boolean }>(db, sub, "select public.has_permission($1) ok", [p]))[0].ok;
  it("marketing no puede ver recetas ni publicar", async () => {
    expect(await can(U.marketing, "recetas.ver")).toBe(false);
    expect(await can(U.marketing, "contenidos.publicar")).toBe(false);
    expect(await can(U.marketing, "contenidos.gestionar")).toBe(true);
  });
  it("regente aprueba información sanitaria; cliente no accede al panel", async () => {
    expect(await can(U.regente, "productos.aprobar_sanitario")).toBe(true);
    expect(await can(U.cliente, "panel.acceder")).toBe(false);
  });
});

describe("solicitudes de contacto", () => {
  it("un anónimo puede crear, pero no leer", async () => {
    await as(db, null, ...contact());
    await expect(as(db, null, "select * from public.contact_requests")).rejects.toThrow();
  });
  it("un anónimo no puede crear con estado manipulado", async () => {
    await expect(as(db, null, ...contact("cerrado"))).rejects.toThrow(/row-level security/);
  });
  it("cliente no ve solicitudes; comercial sí y recibe notificación", async () => {
    expect(await as(db, U.cliente, "select id from public.contact_requests")).toHaveLength(0);
    expect((await as(db, U.comercial, "select id from public.contact_requests")).length).toBeGreaterThan(0);
    const n = await as<{ title: string }>(db, U.comercial, "select title from public.notifications");
    expect(n.some((x) => x.title.startsWith("Nueva solicitud"))).toBe(true);
    expect(await as(db, U.marketing, "select id from public.notifications")).toHaveLength(0);
  });
});

describe("roles", () => {
  it("solo quien tiene usuarios.gestionar asigna roles", async () => {
    await expect(
      as(db, U.comercial, "insert into public.role_assignments (user_id, role, granted_by) values ($1, 'administrador', $2)", [U.cliente, U.comercial]),
    ).rejects.toThrow(/row-level security/);
    await as(db, U.superadmin, "insert into public.role_assignments (user_id, role, granted_by) values ($1, 'soporte', $2)", [U.cliente, U.superadmin]);
    const r = await as(db, U.cliente, "select role from public.role_assignments where user_id = $1", [U.cliente]);
    expect(r.map((x) => x.role)).toContain("soporte");
  });
  it("no se puede retirar el último superadministrador", async () => {
    await expect(as(db, U.superadmin, "delete from public.role_assignments where role = 'superadmin'")).rejects.toThrow(/último superadministrador/);
  });
  it("cada cambio de rol queda auditado con su autor", async () => {
    const a = await as<{ actor_id: string; action: string }>(db, U.superadmin, "select actor_id, action from public.audit_logs where entity = 'role_assignments' and entity_id = $1", [U.cliente]);
    expect(a.some((x) => x.actor_id === U.superadmin && x.action === "insert")).toBe(true);
  });
  it("la auditoría es inmutable y no visible sin permiso", async () => {
    expect(await as(db, U.marketing, "select id from public.audit_logs")).toHaveLength(0);
    await expect(db.query("update public.audit_logs set action = 'x'")).rejects.toThrow(/inmutable/);
  });
});

describe("contenidos", () => {
  it("marketing redacta pero no publica; regente publica", async () => {
    await as(db, U.marketing, "insert into public.blog_posts (slug, title, author_id) values ('nota-1', 'Nota de prueba', $1)", [U.marketing]);
    await expect(as(db, U.marketing, "update public.blog_posts set status = 'publicado' where slug = 'nota-1'")).rejects.toThrow(/aprobación/);
    await as(db, U.regente, "update public.blog_posts set status = 'publicado' where slug = 'nota-1'");
    const pub = await as<{ slug: string; reviewed_by: string }>(db, null, "select slug, reviewed_by from public.blog_posts");
    expect(pub).toEqual([{ slug: "nota-1", reviewed_by: U.regente }]);
  });
  it("los borradores no son públicos", async () => {
    await as(db, U.marketing, "insert into public.blog_posts (slug, title) values ('borrador-x', 'Borrador privado')");
    const pub = await as<{ slug: string }>(db, null, "select slug from public.blog_posts");
    expect(pub.map((p) => p.slug)).not.toContain("borrador-x");
  });
  it("noticias del grupo por marca y categoría de responsabilidad social", async () => {
    await as(db, U.regente, "insert into public.blog_posts (slug, title, brand, category, status) values ('rs-1', 'Jornada social', 'maxar', 'responsabilidad_social', 'publicado')");
    const pub = await as<{ brand: string; category: string }>(db, null, "select brand, category from public.blog_posts where slug = 'rs-1'");
    expect(pub).toEqual([{ brand: "maxar", category: "responsabilidad_social" }]);
    const old = await as<{ brand: string }>(db, null, "select brand from public.blog_posts where slug = 'nota-1'");
    expect(old[0].brand).toBe("maxifarma");
    await expect(as(db, U.regente, "insert into public.blog_posts (slug, title, brand) values ('x-1', 'Marca inválida', 'otra')")).rejects.toThrow();
  });
});

describe("organizaciones", () => {
  it("el cliente registra su institución en estado pendiente; no puede auto-aprobarse", async () => {
    await expect(
      as(db, U.cliente, "insert into public.organizations (legal_name, nit, created_by, status) values ('Clínica X', '900123456-7', $1, 'aprobada')", [U.cliente]),
    ).rejects.toThrow(/row-level security/);
    await as(db, U.cliente, "insert into public.organizations (legal_name, nit, created_by) values ('Clínica X', '900123456-7', $1)", [U.cliente]);
    await as(db, U.cliente, "insert into public.organization_members (organization_id, user_id, member_role) select id, $1, 'administrador' from public.organizations where nit = '900123456-7'", [U.cliente]);
    await expect(as(db, U.cliente, "update public.organizations set status = 'aprobada'")).resolves.toBeDefined();
    const st = await db.query<{ status: string }>("select status from public.organizations where nit = '900123456-7'");
    expect(st.rows[0].status).toBe("pendiente"); // el update del cliente no afecta filas (RLS)
  });
  it("al aprobarla, sus miembros reciben el rol comprador_b2b", async () => {
    await as(db, U.comercial, "update public.organizations set status = 'aprobada', reviewed_by = $1, reviewed_at = now() where nit = '900123456-7'", [U.comercial]);
    const r = await as<{ role: string }>(db, U.cliente, "select role from public.role_assignments where user_id = $1", [U.cliente]);
    expect(r.map((x) => x.role)).toContain("comprador_b2b");
  });
});

describe("configuración", () => {
  it("anónimos leen solo configuración pública y no pueden modificarla", async () => {
    const r = await as<{ key: string }>(db, null, "select key from public.settings order by key");
    expect(r.map((x) => x.key)).toEqual(["site.assets", "site.contact", "site.social"]);
    await expect(as(db, null, "update public.settings set value = '{}'")).rejects.toThrow();
    await as(db, U.marketing, "update public.settings set value = '{}' where key = 'site.contact'");
    const c = await db.query<{ value: { phones: string[] } }>("select value from public.settings where key = 'site.contact'");
    expect(c.rows[0].value.phones).toHaveLength(2); // marketing no tiene configuracion.gestionar
  });
});

describe("PQRS y línea ética", () => {
  it("un anónimo radica un reporte ético; comercial no lo ve, superadmin sí", async () => {
    await as(db, null, "insert into public.contact_requests (brand, type, name, email, message) values ('maxar','etica','Reporte anónimo','','Descripción del hecho reportado')");
    await as(db, null, "insert into public.contact_requests (brand, type, name, email, message) values ('dym','pqrs','Ana Pérez','a@x.co','Petición de información del pedido')");
    const com = await as<{ type: string }>(db, U.comercial, "select type from public.contact_requests");
    expect(com.map((r) => r.type)).toContain("pqrs");
    expect(com.map((r) => r.type)).not.toContain("etica");
    const sup = await as<{ type: string }>(db, U.superadmin, "select type from public.contact_requests where type = 'etica'");
    expect(sup).toHaveLength(1);
    const notif = await as<{ title: string; body: string | null }>(db, U.superadmin, "select title, body from public.notifications where title like '%ética%'");
    expect(notif[0]).toMatchObject({ title: "Nuevo reporte en la línea ética", body: null });
  });
});
