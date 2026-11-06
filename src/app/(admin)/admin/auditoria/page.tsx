import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { requireStaff } from "@/server/auth/session";
import { listAudit } from "@/server/admin/queries";
import { AdminPageHeader, EmptyState, fmtDate } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Auditoría" };

const ENTITIES: Record<string, string> = {
  role_assignments: "Roles", profiles: "Perfiles", settings: "Configuración", organizations: "Instituciones",
  contact_requests: "Solicitudes", cms_banners: "Banners", blog_posts: "Artículos", exportacion: "Exportaciones",
};
const ACTIONS: Record<string, string> = { insert: "Creó", update: "Modificó", delete: "Eliminó", exportar: "Exportó" };

function changed(before: unknown, after: unknown) {
  if (!before || !after || typeof before !== "object" || typeof after !== "object") return [];
  const b = before as Record<string, unknown>;
  const a = after as Record<string, unknown>;
  return Object.keys(a).filter((k) => !["updated_at"].includes(k) && JSON.stringify(a[k]) !== JSON.stringify(b[k]));
}

export default async function AuditoriaPage({ searchParams }: PageProps<"/admin/auditoria">) {
  const user = await requireStaff("auditoria.ver");
  const sp = await searchParams;
  const entity = typeof sp.entidad === "string" && sp.entidad in ENTITIES ? sp.entidad : undefined;
  const page = Number(sp.pagina) || 1;
  const { rows, hasNext } = await listAudit(user, { entity, page });
  const qs = (p: number) => `/admin/auditoria?${new URLSearchParams({ ...(entity ? { entidad: entity } : {}), pagina: String(p) })}`;

  return (
    <>
      <AdminPageHeader
        title="Auditoría"
        description="Registro inmutable de operaciones: quién hizo qué y cuándo."
        actions={<ButtonLink href={`/admin/exportar/auditoria${entity ? `?entidad=${entity}` : ""}`} variant="secondary" size="sm"><Download aria-hidden className="h-4 w-4" /> Exportar CSV</ButtonLink>}
      />
      <nav aria-label="Filtrar por módulo" className="mb-5 flex flex-wrap gap-2">
        <Link href="/admin/auditoria" aria-current={!entity ? "page" : undefined} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white">Todo</Link>
        {Object.entries(ENTITIES).map(([k, v]) => (
          <Link key={k} href={`/admin/auditoria?entidad=${k}`} aria-current={entity === k ? "page" : undefined} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white">{v}</Link>
        ))}
      </nav>
      {rows.length === 0 ? (
        <EmptyState title="Sin registros" />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="border-b border-line bg-ice text-xs uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-4 py-3">Fecha</th>
                <th scope="col" className="px-4 py-3">Usuario</th>
                <th scope="col" className="px-4 py-3">Acción</th>
                <th scope="col" className="px-4 py-3">Detalle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => {
                const fields = changed(r.before, r.after);
                return (
                  <tr key={r.id}>
                    <td className="whitespace-nowrap px-4 py-3 text-muted">{fmtDate(r.at)}</td>
                    <td className="px-4 py-3 font-medium">{r.actor_name ?? "Sistema"}</td>
                    <td className="px-4 py-3">{ACTIONS[r.action] ?? r.action} · {ENTITIES[r.entity] ?? r.entity}</td>
                    <td className="px-4 py-3 text-muted">
                      {r.action === "update" && fields.length > 0 ? `Campos: ${fields.join(", ")}` : r.entity_id ? `ID ${r.entity_id.slice(0, 8)}…` : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <div className="mt-5 flex justify-between text-sm">
        {page > 1 ? <Link href={qs(page - 1)} className="font-semibold text-navy hover:underline">← Más recientes</Link> : <span />}
        {hasNext && <Link href={qs(page + 1)} className="font-semibold text-navy hover:underline">Anteriores →</Link>}
      </div>
    </>
  );
}
