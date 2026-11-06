import type { Metadata } from "next";
import { requireStaff } from "@/server/auth/session";
import { listUsers } from "@/server/admin/queries";
import { setUserRole, setUserStatus } from "@/server/admin/actions";
import { PERMISSIONS, ROLE_LABELS, ROLE_PERMISSIONS, ROLES } from "@/domain/rbac";
import { AdminPageHeader, EmptyState, StatusBadge, fmtDate } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/action-form";
import { inputCls } from "@/components/ui/form";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Usuarios y roles" };

export default async function UsuariosPage({ searchParams }: PageProps<"/admin/usuarios">) {
  const user = await requireStaff("usuarios.ver");
  const q = (await searchParams).q;
  const query = typeof q === "string" ? q.slice(0, 80) : undefined;
  const rows = await listUsers(user, query);
  const canManage = user.permissions.has("usuarios.gestionar");

  return (
    <>
      <AdminPageHeader title="Usuarios y roles" description="Asigne roles con el mínimo privilegio necesario. Cada cambio queda en la auditoría." />
      <form className="mb-5 flex gap-2" role="search">
        <label htmlFor="uq" className="sr-only">Buscar usuario</label>
        <input id="uq" name="q" defaultValue={query} placeholder="Buscar por nombre o correo" className={`${inputCls} max-w-sm`} />
        <button className="rounded-lg border border-line bg-white px-4 text-sm font-semibold text-navy hover:bg-ice">Buscar</button>
      </form>

      {rows.length === 0 ? (
        <EmptyState title="Sin resultados" />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead className="border-b border-line bg-ice text-xs uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Usuario</th>
                <th scope="col" className="px-4 py-3 font-semibold">Roles</th>
                <th scope="col" className="px-4 py-3 font-semibold">Estado</th>
                <th scope="col" className="px-4 py-3 font-semibold">Alta</th>
                {canManage && <th scope="col" className="px-4 py-3 font-semibold">Gestionar</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((u) => (
                <tr key={u.id} className="align-top">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink">{u.full_name || "—"}</p>
                    <p className="text-muted">{u.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <ul className="flex flex-wrap gap-1">
                      {u.roles.map((r) => (
                        <li key={r} className="rounded bg-mist px-2 py-0.5 text-xs font-semibold text-navy">{ROLE_LABELS[r]}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={u.status} /></td>
                  <td className="px-4 py-3 text-muted">{fmtDate(u.created_at)}</td>
                  {canManage && (
                    <td className="space-y-3 px-4 py-3">
                      <ActionForm action={setUserRole} submitLabel="Aplicar" compact>
                        <>
                          <div className="flex flex-wrap gap-2">
                            <input type="hidden" name="userId" value={u.id} />
                            <label className="sr-only" htmlFor={`op-${u.id}`}>Operación</label>
                            <select id={`op-${u.id}`} name="op" className={`${inputCls} w-auto py-1.5 text-sm`}>
                              <option value="grant">Asignar</option>
                              <option value="revoke">Retirar</option>
                            </select>
                            <label className="sr-only" htmlFor={`role-${u.id}`}>Rol</label>
                            <select id={`role-${u.id}`} name="role" className={`${inputCls} w-auto py-1.5 text-sm`}>
                              {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
                            </select>
                          </div>
                        </>
                      </ActionForm>
                      {u.id !== user.id && (
                        <ActionForm
                          action={setUserStatus}
                          submitLabel={u.status === "activo" ? "Suspender cuenta" : "Reactivar cuenta"}
                          confirm={u.status === "activo" ? "¿Suspender esta cuenta? Perderá acceso inmediatamente." : undefined}
                          compact
                        >
                          <>
                            <>
                              <input type="hidden" name="userId" value={u.id} />
                              <input type="hidden" name="status" value={u.status === "activo" ? "suspendido" : "activo"} />
                            </>
                          </>
                        </ActionForm>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <details className="mt-10 rounded-lg border border-line bg-white">
        <summary className="cursor-pointer px-5 py-4 font-semibold text-navy">Matriz de permisos por rol</summary>
        <div className="overflow-x-auto border-t border-line">
          <table className="w-full min-w-[56rem] text-xs">
            <thead className="bg-ice">
              <tr>
                <th scope="col" className="px-3 py-2 text-left font-semibold text-muted">Permiso</th>
                {ROLES.map((r) => <th key={r} scope="col" className="px-2 py-2 font-semibold text-muted">{ROLE_LABELS[r].split(" ")[0]}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {(Object.keys(PERMISSIONS) as (keyof typeof PERMISSIONS)[]).map((p) => (
                <tr key={p}>
                  <th scope="row" className="px-3 py-2 text-left font-medium text-ink">{PERMISSIONS[p]}</th>
                  {ROLES.map((r) => (
                    <td key={r} className="px-2 py-2 text-center">
                      {ROLE_PERMISSIONS[r].includes(p) ? <span aria-label="Sí" className="font-bold text-success">✓</span> : <span aria-label="No" className="text-line">·</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
