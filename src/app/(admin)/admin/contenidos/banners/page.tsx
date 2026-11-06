import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireStaff } from "@/server/auth/session";
import { listBanners } from "@/server/admin/queries";
import { deleteBanner } from "@/server/admin/actions";
import { AdminPageHeader, EmptyState, StatusBadge, fmtDate } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/card";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Banners" };
const PLACEMENT: Record<string, string> = { inicio_anuncio: "Barra de anuncio", inicio_destacado: "Carrusel principal" };

export default async function BannersPage({ searchParams }: PageProps<"/admin/contenidos/banners">) {
  const user = await requireStaff("contenidos.gestionar");
  const ok = (await searchParams).ok;
  const rows = await listBanners(user);
  return (
    <>
      <AdminPageHeader
        title="Banners"
        description="Mensajes destacados del inicio, con vigencia y prioridad. Publicar requiere aprobación."
        actions={<ButtonLink href="/admin/contenidos/banners/nuevo" size="sm"><Plus aria-hidden className="h-4 w-4" /> Nuevo banner</ButtonLink>}
      />
      {ok && <Notice title="Cambios guardados" className="mb-5">El sitio refleja los banners publicados y vigentes.</Notice>}
      {rows.length === 0 ? (
        <EmptyState title="Aún no hay banners" action={<ButtonLink href="/admin/contenidos/banners/nuevo" size="sm">Crear el primero</ButtonLink>} />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b border-line bg-ice text-xs uppercase tracking-wider text-muted">
              <tr><th className="px-4 py-3">Título</th><th className="px-4 py-3">Ubicación</th><th className="px-4 py-3">Vigencia</th><th className="px-4 py-3">Estado</th><th className="px-4 py-3"><span className="sr-only">Acciones</span></th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-3"><Link href={`/admin/contenidos/banners/${b.id}`} className="font-semibold text-navy hover:underline">{b.title}</Link></td>
                  <td className="px-4 py-3 text-muted">{PLACEMENT[b.placement]} · P{b.priority}</td>
                  <td className="px-4 py-3 text-muted">{b.starts_at || b.ends_at ? `${fmtDate(b.starts_at)} → ${fmtDate(b.ends_at)}` : "Sin límite"}</td>
                  <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <form action={deleteBanner}>
                      <input type="hidden" name="id" value={b.id} />
                      <button className="text-sm font-semibold text-danger hover:underline">Eliminar</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
