/**
 * Matriz de roles y permisos (fuente única). La migración SQL
 * `*_permissions.sql` se genera desde aquí (npm run db:permissions) y un test
 * verifica que ambas coincidan. La autorización real ocurre en Postgres (RLS +
 * has_permission) y se repite en el servidor de Next antes de cada acción.
 */

export const ROLES = [
  "superadmin",
  "administrador",
  "regente_farmaceutico",
  "comercial",
  "inventario_logistica",
  "marketing",
  "finanzas",
  "soporte",
  "comprador_b2b",
  "cliente",
] as const;
export type AppRole = (typeof ROLES)[number];

export const ROLE_LABELS: Record<AppRole, string> = {
  superadmin: "Superadministrador",
  administrador: "Administrador",
  regente_farmaceutico: "Regente farmacéutico / Dirección técnica",
  comercial: "Comercial",
  inventario_logistica: "Inventario y logística",
  marketing: "Marketing",
  finanzas: "Finanzas",
  soporte: "Soporte",
  comprador_b2b: "Comprador institucional",
  cliente: "Cliente",
};

export const STAFF_ROLES: readonly AppRole[] = ROLES.filter((r) => r !== "comprador_b2b" && r !== "cliente");

export const PERMISSIONS = {
  "panel.acceder": "Acceder al panel administrativo",
  "usuarios.ver": "Ver usuarios y sus roles",
  "usuarios.gestionar": "Asignar y retirar roles",
  "configuracion.gestionar": "Editar datos corporativos y configuración",
  "auditoria.ver": "Consultar el registro de auditoría",
  "solicitudes.gestionar": "Gestionar solicitudes de contacto y cotización",
  "instituciones.ver": "Ver organizaciones institucionales",
  "instituciones.gestionar": "Validar organizaciones y asignar asesor",
  "contenidos.gestionar": "Crear y editar banners y artículos",
  "contenidos.publicar": "Aprobar y publicar contenidos",
  "productos.gestionar": "Crear y editar productos",
  "productos.aprobar_sanitario": "Aprobar la clasificación sanitaria de productos",
  "inventario.gestionar": "Registrar movimientos de inventario",
  "pedidos.gestionar": "Gestionar pedidos y despachos",
  "pagos.ver": "Consultar pagos y conciliaciones",
  "reportes.ver": "Consultar reportes y analítica",
  "marketing.campanas": "Gestionar campañas y cupones",
  "recetas.ver": "Acceder a fórmulas médicas (datos sensibles)",
  "etica.gestionar": "Atender reportes confidenciales de la línea ética",
} as const;
export type Permission = keyof typeof PERMISSIONS;
const ALL = Object.keys(PERMISSIONS) as Permission[];

export const ROLE_PERMISSIONS: Record<AppRole, readonly Permission[]> = {
  superadmin: ALL,
  // Administra la operación, pero no asigna roles, no aprueba fichas sanitarias ni ve recetas.
  administrador: ALL.filter((p) => !["usuarios.gestionar", "productos.aprobar_sanitario", "recetas.ver"].includes(p)),
  regente_farmaceutico: [
    "panel.acceder",
    "productos.gestionar",
    "productos.aprobar_sanitario",
    "recetas.ver",
    "contenidos.gestionar",
    "contenidos.publicar",
    "inventario.gestionar",
    "pedidos.gestionar",
  ],
  comercial: ["panel.acceder", "solicitudes.gestionar", "instituciones.ver", "instituciones.gestionar", "pedidos.gestionar", "reportes.ver"],
  inventario_logistica: ["panel.acceder", "inventario.gestionar", "pedidos.gestionar"],
  // Marketing redacta pero no publica, y nunca accede a recetas.
  marketing: ["panel.acceder", "contenidos.gestionar", "marketing.campanas", "reportes.ver"],
  // Finanzas consulta, no aprueba contenido sanitario.
  finanzas: ["panel.acceder", "pagos.ver", "reportes.ver"],
  soporte: ["panel.acceder", "solicitudes.gestionar"],
  comprador_b2b: [],
  cliente: [],
};

export const permissionsFor = (roles: readonly AppRole[]) => new Set(roles.flatMap((r) => ROLE_PERMISSIONS[r]));
export const isStaff = (roles: readonly AppRole[]) => roles.some((r) => STAFF_ROLES.includes(r));

/** SQL determinista para la migración de permisos. */
export function permissionsSql() {
  const esc = (s: string) => s.replace(/'/g, "''");
  const perms = ALL.map((k) => `  ('${k}', '${esc(PERMISSIONS[k])}')`).join(",\n");
  const pairs = ROLES.flatMap((r) => ROLE_PERMISSIONS[r].map((p) => `  ('${r}', '${p}')`)).join(",\n");
  return `-- GENERADO desde src/domain/rbac.ts (npm run db:permissions). No editar a mano.
insert into public.permissions (key, description) values
${perms}
on conflict (key) do update set description = excluded.description;

delete from public.role_permissions;
insert into public.role_permissions (role, permission) values
${pairs};
`;
}
