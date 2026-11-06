import type { Metadata } from "next";
import { requireStaff } from "@/server/auth/session";
import { AdminPageHeader } from "@/components/admin/ui";
import { PostEditor } from "../../editors";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Nuevo artículo" };

export default async function NuevoArticulo() {
  const user = await requireStaff("contenidos.gestionar");
  return (
    <>
      <AdminPageHeader title="Nuevo artículo" />
      <PostEditor canPublish={user.permissions.has("contenidos.publicar")} />
    </>
  );
}
