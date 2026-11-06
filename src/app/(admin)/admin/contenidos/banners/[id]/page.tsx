import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireStaff } from "@/server/auth/session";
import { getBanner } from "@/server/admin/queries";
import { AdminPageHeader } from "@/components/admin/ui";
import { BannerEditor } from "../../editors";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Editar banner" };

export default async function EditBanner({ params }: PageProps<"/admin/contenidos/banners/[id]">) {
  const user = await requireStaff("contenidos.gestionar");
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const banner = await getBanner(user, id.data);
  if (!banner) notFound();
  return (
    <>
      <AdminPageHeader title="Editar banner" />
      <BannerEditor banner={banner} canPublish={user.permissions.has("contenidos.publicar")} />
    </>
  );
}
