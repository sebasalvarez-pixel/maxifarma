import type { Metadata } from "next";
import { Download, Mail, Phone } from "lucide-react";
import { requireStaff } from "@/server/auth/session";
import { listContactRequests } from "@/server/admin/queries";
import { updateContactRequest } from "@/server/admin/actions";
import { REQUEST_TYPES } from "@/server/contact/schema";
import { AdminPageHeader, EmptyState, FilterTabs, StatusBadge, fmtDate } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/action-form";
import { inputCls } from "@/components/ui/form";
import { ButtonLink } from "@/components/ui/button";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Solicitudes" };
const STATES = ["nuevo", "en_gestion", "cerrado"] as const;
const BRANDS = [
  { value: "maxifarma", label: "MAXIFARMA", color: "#202656" },
  { value: "dym", label: "D&M", color: "#0C3B54" },
  { value: "maxar", label: "MAXAR", color: "#0E1726" },
] as const;
/** Etiquetas de todos los tipos que llegan a contact_requests (incluye PQRS y línea ética). */
const TYPE_LABELS: Record<string, string> = { ...REQUEST_TYPES, pqrs: "PQRS", etica: "Línea ética (confidencial)" };
const TYPES = [
  { value: "pqrs", label: "PQRS" },
  { value: "etica", label: "Línea ética" },
] as const;

export default async function SolicitudesPage({ searchParams }: PageProps<"/admin/solicitudes">) {
  const user = await requireStaff("solicitudes.gestionar");
  const sp = await searchParams;
  const status = STATES.find((s) => s === sp.estado);
  const brand = BRANDS.find((b) => b.value === sp.empresa)?.value;
  const type = TYPES.find((t) => t.value === sp.tipo)?.value;
  const rows = await listContactRequests(user, status, brand, type);

  return (
    <>
      <AdminPageHeader
        title="Solicitudes"
        description="Contacto, cotizaciones, registros, PQRS y reportes de la línea ética recibidos desde los sitios del grupo."
        actions={
          <ButtonLink href={`/admin/exportar/solicitudes${status ? `?estado=${status}` : ""}`} variant="secondary" size="sm">
            <Download aria-hidden className="h-4 w-4" /> Exportar CSV
          </ButtonLink>
        }
      />
      <nav aria-label="Filtrar por empresa" className="mb-3 flex flex-wrap gap-2">
        {[{ value: undefined, label: "Todas las empresas" }, ...BRANDS].map((b) => (
          <a
            key={b.label}
            href={`/admin/solicitudes?${new URLSearchParams({ ...(status ? { estado: status } : {}), ...(b.value ? { empresa: b.value } : {}), ...(type ? { tipo: type } : {}) })}`}
            aria-current={brand === b.value ? "page" : undefined}
            className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white"
          >
            {b.label}
          </a>
        ))}
      </nav>
      <nav aria-label="Filtrar por tipo" className="mb-3 flex flex-wrap gap-2">
        {[{ value: undefined, label: "Todos los tipos" }, ...TYPES].map((t) => (
          <a
            key={t.label}
            href={`/admin/solicitudes?${new URLSearchParams({ ...(status ? { estado: status } : {}), ...(brand ? { empresa: brand } : {}), ...(t.value ? { tipo: t.value } : {}) })}`}
            aria-current={type === t.value ? "page" : undefined}
            className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white"
          >
            {t.label}
          </a>
        ))}
      </nav>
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
                  <span className="rounded px-2 py-0.5 text-xs font-bold text-white" style={{ background: BRANDS.find((b) => b.value === r.brand)?.color }}>
                    {BRANDS.find((b) => b.value === r.brand)?.label}
                  </span>
                  <span className="font-semibold text-ink">{r.organization || r.name}</span>
                  <span className="text-sm text-muted">{TYPE_LABELS[r.type] ?? r.type}</span>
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
                    {r.details?.referencias?.length ? (
                      <div className="mt-4 rounded-lg border border-line">
                        <p className="border-b border-line bg-ice px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted">
                          Cotización · fecha requerida {r.details.fechaRequerida} · {r.details.lineas?.join(", ")}
                        </p>
                        <table className="w-full text-sm">
                          <thead className="text-left text-xs text-muted"><tr><th className="px-4 py-2">Referencia</th><th className="px-4 py-2">Cantidad</th></tr></thead>
                          <tbody className="divide-y divide-line">
                            {r.details.referencias.map((it, i) => (
                              <tr key={i}><td className="px-4 py-2">{it.reference}</td><td className="px-4 py-2 tabular-nums">{it.quantity} {it.unit}</td></tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="mt-4 whitespace-pre-wrap rounded-lg bg-ice p-4 text-sm leading-relaxed text-ink">{r.message}</p>
                    )}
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
