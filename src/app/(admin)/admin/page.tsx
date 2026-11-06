import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, CircleDollarSign, PackageX, ShoppingBag } from "lucide-react";
import { requireStaff } from "@/server/auth/session";
import { dashboardCounts } from "@/server/admin/queries";
import { AdminPageHeader, StatCard } from "@/components/admin/ui";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Inicio" };

const futureKpis = [
  { icon: CircleDollarSign, label: "Ventas e ingresos", phase: "Fase 4–5", text: "Se calcularán con pedidos y pagos reales." },
  { icon: ShoppingBag, label: "Pedidos y ticket promedio", phase: "Fase 4", text: "Disponible con el módulo de pedidos." },
  { icon: PackageX, label: "Bajo inventario y vencimientos", phase: "Fase 4", text: "Alertas por lote y fecha de vencimiento." },
  { icon: BarChart3, label: "Gráficas por período", phase: "Fase 6", text: "Día, semana, mes y año con comparación." },
];

export default async function AdminHome() {
  const user = await requireStaff();
  const c = await dashboardCounts(user);
  const has = (p: Parameters<typeof user.permissions.has>[0]) => user.permissions.has(p);
  const hour = Number(new Intl.DateTimeFormat("es-CO", { hour: "numeric", hour12: false, timeZone: "America/Bogota" }).format(new Date()));
  const greet = hour < 12 ? "Buenos días" : hour < 19 ? "Buenas tardes" : "Buenas noches";

  return (
    <>
      <AdminPageHeader title={`${greet}, ${user.fullName.split(" ")[0] || "equipo"}`} description="Resumen de la operación con datos reales de la base de datos." />

      <section aria-labelledby="pendientes">
        <h2 id="pendientes" className="mb-3 text-sm font-bold uppercase tracking-wider text-muted">Pendientes</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {has("solicitudes.gestionar") && (
            <>
              <StatCard label="Solicitudes nuevas" value={c.solicitudes_nuevas} href="/admin/solicitudes?estado=nuevo" />
              <StatCard label="Solicitudes en gestión" value={c.solicitudes_gestion} href="/admin/solicitudes?estado=en_gestion" />
            </>
          )}
          {has("instituciones.ver") && <StatCard label="Instituciones por validar" value={c.instituciones_pendientes} href="/admin/instituciones?estado=pendiente" />}
          {has("contenidos.gestionar") && <StatCard label="Artículos en revisión" value={c.articulos_revision} href="/admin/contenidos/articulos" />}
        </div>
      </section>

      <section aria-labelledby="general" className="mt-10">
        <h2 id="general" className="mb-3 text-sm font-bold uppercase tracking-wider text-muted">General</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {has("instituciones.ver") && <StatCard label="Instituciones aprobadas" value={c.instituciones_aprobadas} />}
          {has("usuarios.ver") && <StatCard label="Usuarios registrados" value={c.usuarios} href="/admin/usuarios" />}
          {has("contenidos.gestionar") && <StatCard label="Artículos publicados" value={c.articulos_publicados} />}
        </div>
      </section>

      <section aria-labelledby="proximos" className="mt-10">
        <h2 id="proximos" className="mb-3 text-sm font-bold uppercase tracking-wider text-muted">Indicadores comerciales</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {futureKpis.map((k) => (
            <div key={k.label} className="rounded-lg border border-dashed border-navy/20 bg-white p-5">
              <k.icon aria-hidden className="h-5 w-5 text-navy/50" />
              <p className="mt-3 text-sm font-semibold text-ink">{k.label}</p>
              <p className="mt-1 text-xs text-muted">{k.text}</p>
              <p className="mt-3 text-xs font-semibold text-navy/60">Sin datos · {k.phase}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">
          Los indicadores de ventas no se muestran con cifras de ejemplo: aparecerán cuando existan pedidos reales. Ver <Link href="/admin/auditoria" className="underline">auditoría</Link> para la actividad reciente.
        </p>
      </section>
    </>
  );
}
