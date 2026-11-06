import type { Metadata } from "next";
import { requireStaff } from "@/server/auth/session";
import { listOrganizations, listStaff } from "@/server/admin/queries";
import { reviewOrganization } from "@/server/admin/actions";
import { AdminPageHeader, EmptyState, FilterTabs, StatusBadge, fmtDate } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/action-form";
import { inputCls } from "@/components/ui/form";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Instituciones" };
const STATES = ["pendiente", "aprobada", "rechazada", "suspendida"] as const;

export default async function InstitucionesPage({ searchParams }: PageProps<"/admin/instituciones">) {
  const user = await requireStaff("instituciones.ver");
  const estado = (await searchParams).estado;
  const status = STATES.find((s) => s === estado);
  const [rows, staff] = await Promise.all([listOrganizations(user, status), listStaff(user)]);
  const canManage = user.permissions.has("instituciones.gestionar");

  return (
    <>
      <AdminPageHeader title="Instituciones" description="Validación de organizaciones, asignación de asesor y condiciones comerciales. Al aprobar, sus usuarios obtienen acceso institucional." />
      <FilterTabs
        base="/admin/instituciones"
        current={status}
        options={[{ label: "Todas" }, ...STATES.map((s) => ({ value: s, label: { pendiente: "Pendientes", aprobada: "Aprobadas", rechazada: "Rechazadas", suspendida: "Suspendidas" }[s] }))]}
      />
      {rows.length === 0 ? (
        <EmptyState title="No hay instituciones" text="Las organizaciones registradas desde «Mi cuenta» aparecerán aquí para su validación." />
      ) : (
        <ul className="space-y-3">
          {rows.map((o) => (
            <li key={o.id}>
              <details className="rounded-lg border border-line bg-white open:shadow-[var(--shadow-card)]">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4">
                  <StatusBadge status={o.status} />
                  <span className="font-semibold text-ink">{o.legal_name}</span>
                  <span className="text-sm text-muted">NIT {o.nit}</span>
                  <span className="ml-auto text-sm text-muted">{fmtDate(o.created_at)}</span>
                </summary>
                <div className="grid gap-6 border-t border-line px-5 py-5 lg:grid-cols-[1fr_22rem]">
                  <dl className="grid content-start gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                    <div><dt className="text-muted">Ciudad</dt><dd className="font-medium">{o.city ?? "—"}</dd></div>
                    <div><dt className="text-muted">Correo</dt><dd className="font-medium">{o.email ?? "—"}</dd></div>
                    <div><dt className="text-muted">Teléfono</dt><dd className="font-medium">{o.phone ?? "—"}</dd></div>
                    <div><dt className="text-muted">Usuarios vinculados</dt><dd className="font-medium">{o.members}</dd></div>
                    <div><dt className="text-muted">Asesor</dt><dd className="font-medium">{o.advisor_name ?? "Sin asignar"}</dd></div>
                  </dl>
                  {canManage ? (
                    <ActionForm action={reviewOrganization} submitLabel="Guardar revisión" compact>
                      <>
                        <div className="space-y-3">
                          <input type="hidden" name="id" value={o.id} />
                          <label className="block text-sm font-semibold">
                            Estado
                            <select name="status" defaultValue={o.status} className={`${inputCls} mt-1`}>
                              {STATES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
                            </select>
                          </label>
                          <label className="block text-sm font-semibold">
                            Asesor comercial
                            <select name="advisor" defaultValue={o.advisor_id ?? ""} className={`${inputCls} mt-1`}>
                              <option value="">Sin asignar</option>
                              {staff.map((s) => <option key={s.id} value={s.id}>{s.full_name}</option>)}
                            </select>
                          </label>
                          <label className="block text-sm font-semibold">
                            Condiciones comerciales
                            <textarea name="terms" rows={2} defaultValue={o.commercial_terms ?? ""} className={`${inputCls} mt-1`} />
                          </label>
                          <label className="block text-sm font-semibold">
                            Notas de validación
                            <textarea name="notes" rows={2} defaultValue={o.review_notes ?? ""} className={`${inputCls} mt-1`} />
                          </label>
                        </div>
                      </>
                    </ActionForm>
                  ) : (
                    <p className="text-sm text-muted">Su rol puede consultar, pero no validar instituciones.</p>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
