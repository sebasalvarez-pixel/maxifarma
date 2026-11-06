import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AdminPageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-navy">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

const tones: Record<string, string> = {
  nuevo: "bg-[#e8eefb] text-navy",
  en_gestion: "bg-[#fbf1e3] text-warning",
  cerrado: "bg-mist text-muted",
  pendiente: "bg-[#fbf1e3] text-warning",
  aprobada: "bg-[#e5f3ef] text-success",
  rechazada: "bg-[#fdf3f4] text-danger",
  suspendida: "bg-mist text-muted",
  suspendido: "bg-[#fdf3f4] text-danger",
  activo: "bg-[#e5f3ef] text-success",
  borrador: "bg-mist text-muted",
  en_revision: "bg-[#fbf1e3] text-warning",
  publicado: "bg-[#e5f3ef] text-success",
  archivado: "bg-mist text-muted",
};
const labels: Record<string, string> = {
  nuevo: "Nuevo", en_gestion: "En gestión", cerrado: "Cerrado", pendiente: "Pendiente", aprobada: "Aprobada", rechazada: "Rechazada",
  suspendida: "Suspendida", suspendido: "Suspendido", activo: "Activo", borrador: "Borrador", en_revision: "En revisión", publicado: "Publicado", archivado: "Archivado",
};
export const statusLabel = (s: string) => labels[s] ?? s;

export function StatusBadge({ status }: { status: string }) {
  return <span className={cn("inline-flex rounded px-2 py-0.5 text-xs font-semibold", tones[status] ?? "bg-mist text-ink")}>{statusLabel(status)}</span>;
}

export function StatCard({ label, value, href, hint }: { label: string; value: number | string | null; href?: string; hint?: string }) {
  const body = (
    <>
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className="mt-2 text-3xl font-bold tabular-nums text-ink">{value ?? "—"}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </>
  );
  const cls = "block rounded-lg border border-line bg-white p-5 transition-shadow";
  return href ? <Link href={href} className={cn(cls, "hover:shadow-[var(--shadow-card)]")}>{body}</Link> : <div className={cls}>{body}</div>;
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-navy/20 bg-white px-6 py-14 text-center">
      <p className="font-semibold text-navy">{title}</p>
      {text && <p className="mx-auto mt-1 max-w-md text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function FilterTabs({ base, current, options }: { base: string; current?: string; options: { value?: string; label: string; count?: number }[] }) {
  return (
    <nav aria-label="Filtro" className="mb-5 flex flex-wrap gap-1 border-b border-line">
      {options.map((o) => {
        const active = (o.value ?? "") === (current ?? "");
        return (
          <Link
            key={o.label}
            href={o.value ? `${base}?estado=${o.value}` : base}
            aria-current={active ? "page" : undefined}
            className={cn("-mb-px border-b-2 px-3 py-2 text-sm font-semibold", active ? "border-navy text-navy" : "border-transparent text-muted hover:text-navy")}
          >
            {o.label}
            {o.count !== undefined && <span className="ml-1.5 text-xs text-muted">{o.count}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export const dateFmt = new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Bogota" });
export const fmtDate = (d: string | Date | null) => (d ? dateFmt.format(new Date(d)) : "—");
