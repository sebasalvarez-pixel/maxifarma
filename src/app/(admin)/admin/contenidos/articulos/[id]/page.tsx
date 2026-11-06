import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireStaff } from "@/server/auth/session";
import { getPost } from "@/server/admin/queries";
import { AdminPageHeader } from "@/components/admin/ui";
import { PostEditor } from "../../editors";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Editar artículo" };

export default async function EditArticulo({ params }: PageProps<"/admin/contenidos/articulos/[id]">) {
  const user = await requireStaff("contenidos.gestionar");
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const post = await getPost(user, id.data);
  if (!post) notFound();
  return (
    <>
      <AdminPageHeader title="Editar artículo" />
      <PostEditor post={post} canPublish={user.permissions.has("contenidos.publicar")} />
    </>
  );
}
