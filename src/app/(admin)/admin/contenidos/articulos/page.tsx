import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Plus } from "lucide-react";
import { requireStaff } from "@/server/auth/session";
import { listPosts } from "@/server/admin/queries";
import { POST_BRANDS, postHref, type PostBrand } from "@/server/content";
import { AdminPageHeader, EmptyState, StatusBadge, fmtDate } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/card";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Artículos" };

export default async function ArticulosPage({ searchParams }: PageProps<"/admin/contenidos/articulos">) {
  const user = await requireStaff("contenidos.gestionar");
  const ok = (await searchParams).ok;
  const rows = await listPosts(user);
  const canPublish = user.permissions.has("contenidos.publicar");
  return (
    <>
      <AdminPageHeader
        title="Artículos"
        description={canPublish ? "Revise y publique los artículos enviados a revisión." : "Redacte artículos y envíelos a revisión; un perfil autorizado los publica."}
        actions={<ButtonLink href="/admin/contenidos/articulos/nuevo" size="sm"><Plus aria-hidden className="h-4 w-4" /> Nuevo artículo</ButtonLink>}
      />
      {ok && <Notice title="Cambios guardados" className="mb-5">Los artículos publicados aparecen en el centro de recursos de MAXIFARMA o en las noticias del grupo, según la marca.</Notice>}
      {rows.length === 0 ? (
        <EmptyState title="Aún no hay artículos" text="Los artículos publicados aparecerán en los recursos de MAXIFARMA o en las noticias del grupo." action={<ButtonLink href="/admin/contenidos/articulos/nuevo" size="sm">Escribir el primero</ButtonLink>} />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="border-b border-line bg-ice text-xs uppercase tracking-wider text-muted">
              <tr><th className="px-4 py-3">Título</th><th className="px-4 py-3">Marca</th><th className="px-4 py-3">Autor</th><th className="px-4 py-3">Aprobó</th><th className="px-4 py-3">Actualizado</th><th className="px-4 py-3">Estado</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <Link href={`/admin/contenidos/articulos/${p.id}`} className="font-semibold text-navy hover:underline">{p.title}</Link>
                    {p.status === "publicado" && (
                      <Link href={postHref(p)} className="ml-2 inline-flex items-center gap-1 text-xs text-muted hover:text-navy" target="_blank">
                        Ver <ExternalLink aria-hidden className="h-3 w-3" />
                      </Link>
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted">{POST_BRANDS[p.brand as PostBrand] ?? p.brand}</td>
                  <td className="px-4 py-3 text-muted">{p.author_name ?? "—"}</td>
                  <td className="px-4 py-3 text-muted">{p.reviewer_name ?? "—"}</td>
                  <td className="px-4 py-3 text-muted">{fmtDate(p.updated_at)}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
