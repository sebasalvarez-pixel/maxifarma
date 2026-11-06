import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff, withUser } from "@/server/auth/session";
import { AdminPageHeader, EmptyState, StatusBadge } from "@/components/admin/ui";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Buscar" };

interface Hit { kind: string; title: string; sub: string; status: string | null; href: string }

export default async function BuscarPage({ searchParams }: PageProps<"/admin/buscar">) {
  const user = await requireStaff();
  const raw = (await searchParams).q;
  const q = typeof raw === "string" ? raw.trim().slice(0, 80) : "";
  const has = (p: Parameters<typeof user.permissions.has>[0]) => user.permissions.has(p);

  // Solo se consultan los módulos permitidos; además, RLS filtra cada fila.
  const hits: Hit[] =
    q.length < 2
      ? []
      : await withUser(user, async (tx) => {
          const like = `%${q}%`;
          const out: Hit[] = [];
          if (has("solicitudes.gestionar"))
            out.push(...(await tx.query<Hit>(
              "select 'Solicitud' as kind, coalesce(organization, name) as title, email as sub, status, '/admin/solicitudes' as href from public.contact_requests where name ilike $1 or email ilike $1 or organization ilike $1 or nit ilike $1 limit 10", [like])));
          if (has("instituciones.ver"))
            out.push(...(await tx.query<Hit>(
              "select 'Institución' as kind, legal_name as title, 'NIT ' || nit as sub, status, '/admin/instituciones' as href from public.organizations where legal_name ilike $1 or nit ilike $1 limit 10", [like])));
          if (has("usuarios.ver"))
            out.push(...(await tx.query<Hit>(
              "select 'Usuario' as kind, coalesce(nullif(full_name, ''), email) as title, email as sub, status, '/admin/usuarios?q=' || email as href from public.profiles where full_name ilike $1 or email ilike $1 limit 10", [like])));
          if (has("contenidos.gestionar"))
            out.push(...(await tx.query<Hit>(
              "select 'Artículo' as kind, title, slug as sub, status, '/admin/contenidos/articulos/' || id as href from public.blog_posts where title ilike $1 or slug ilike $1 limit 10", [like])));
          return out;
        });

  return (
    <>
      <AdminPageHeader title="Buscar" description={q ? `Resultados para «${q}»` : "Escriba al menos 2 caracteres en el buscador superior."} />
      {q.length >= 2 && hits.length === 0 && <EmptyState title="Sin resultados" text="Pruebe con otro término." />}
      {hits.length > 0 && (
        <ul className="divide-y divide-line rounded-lg border border-line bg-white">
          {hits.map((h, i) => (
            <li key={i}>
              <Link href={h.href} className="flex flex-wrap items-center gap-3 px-5 py-3 hover:bg-ice">
                <span className="w-24 text-xs font-semibold uppercase tracking-wider text-muted">{h.kind}</span>
                <span className="font-semibold text-ink">{h.title}</span>
                <span className="text-sm text-muted">{h.sub}</span>
                {h.status && <span className="ml-auto"><StatusBadge status={h.status} /></span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
