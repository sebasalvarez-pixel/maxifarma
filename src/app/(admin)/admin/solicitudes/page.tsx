import type { Metadata } from "next";
import { Download, Mail, Phone } from "lucide-react";
import { requireStaff } from "@/server/auth/session";
import { listContactRequests } from "@/server/admin/queries";
import { updateContactRequest } from "@/server/admin/actions";
import { REQUEST_TYPES, type RequestType } from "@/server/contact/schema";
import { AdminPageHeader, EmptyState, FilterTabs, StatusBadge, fmtDate } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/action-form";
import { inputCls } from "@/components/ui/form";
import { ButtonLink } from "@/components/ui/button";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Solicitudes" };
const STATES = ["nuevo", "en_gestion", "cerrado"] as const;

export default async function SolicitudesPage({ searchParams }: PageProps<"/admin/solicitudes">) {
  const user = await requireStaff("solicitudes.gestionar");
  const estado = (await searchParams).estado;
  const status = STATES.find((s) => s === estado);
  const rows = await listContactRequests(user, status);

  return (
    <>
      <AdminPageHeader
        title="Solicitudes"
        description="Mensajes de contacto, cotizaciones y registros recibidos desde el sitio."
        actions={
          <ButtonLink href={`/admin/exportar/solicitudes${status ? `?estado=${status}` : ""}`} variant="secondary" size="sm">
            <Download aria-hidden className="h-4 w-4" /> Exportar CSV
          </ButtonLink>
        }
      />
      <FilterTabs
        base="/admin/solicitudes"
        current={status}
        options={[{ label: "Todas" }, { value: "nuevo", label: "Nuevas" }, { value: "en_gestion", label: "En gestión" }, { value: "cerrado", label: "Cerradas" }]}
      />
      {rows.length === 0 ? (
        <EmptyState title="No hay solicitudes" text="Las solicitudes enviadas desde los formularios del sitio aparecerán aquí." />
      ) : (
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.id}>
              <details className="group rounded-lg border border-line bg-white open:shadow-[var(--shadow-card)]">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4">
                  <StatusBadge status={r.status} />
                  <span className="font-semibold text-ink">{r.organization || r.name}</span>
                  <span className="text-sm text-muted">{REQUEST_TYPES[r.type as RequestType] ?? r.type}</span>
                  <span className="ml-auto text-sm text-muted">{fmtDate(r.created_at)}</span>
                </summary>
                <div className="grid gap-6 border-t border-line px-5 py-5 lg:grid-cols-[1fr_20rem]">
                  <div>
                    <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                      <div><dt className="text-muted">Nombre</dt><dd className="font-medium">{r.name}</dd></div>
                      <div><dt className="text-muted">Correo</dt><dd><a className="inline-flex items-center gap-1 font-medium text-navy hover:underline" href={`mailto:${r.email}`}><Mail aria-hidden className="h-3.5 w-3.5" />{r.email}</a></dd></div>
                      {r.phone && <div><dt className="text-muted">Teléfono</dt><dd><a className="inline-flex items-center gap-1 font-medium text-navy hover:underline" href={`tel:${r.phone}`}><Phone aria-hidden className="h-3.5 w-3.5" />{r.phone}</a></dd></div>}
                      {r.nit && <div><dt className="text-muted">NIT</dt><dd className="font-medium">{r.nit}</dd></div>}
                      {r.city && <div><dt className="text-muted">Ciudad</dt><dd className="font-medium">{r.city}</dd></div>}
                      {r.assigned_name && <div><dt className="text-muted">Asignada a</dt><dd className="font-medium">{r.assigned_name}</dd></div>}
                    </dl>
                    <p className="mt-4 whitespace-pre-wrap rounded-lg bg-ice p-4 text-sm leading-relaxed text-ink">{r.message}</p>
                  </div>
                  <ActionForm action={updateContactRequest} submitLabel="Actualizar" compact>
                    <>
                      <div className="space-y-3">
                        <input type="hidden" name="id" value={r.id} />
                        <label className="block text-sm font-semibold">
                          Estado
                          <select name="status" defaultValue={r.status} className={`${inputCls} mt-1`}>
                            <option value="nuevo">Nuevo</option>
                            <option value="en_gestion">En gestión</option>
                            <option value="cerrado">Cerrado</option>
                          </select>
                        </label>
                        <label className="block text-sm font-semibold">
                          Notas internas
                          <textarea name="notes" rows={3} defaultValue={r.internal_notes ?? ""} className={`${inputCls} mt-1`} />
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                          <input type="checkbox" name="assign" value="me" className="h-4 w-4 accent-navy" /> Asignármela
                        </label>
                      </div>
                    </>
                  </ActionForm>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
