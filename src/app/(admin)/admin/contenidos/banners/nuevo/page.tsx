import type { Metadata } from "next";
import { requireStaff } from "@/server/auth/session";
import { AdminPageHeader } from "@/components/admin/ui";
import { BannerEditor } from "../../editors";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Nuevo banner" };

export default async function NuevoBanner() {
  const user = await requireStaff("contenidos.gestionar");
  return (
    <>
      <AdminPageHeader title="Nuevo banner" />
      <BannerEditor canPublish={user.permissions.has("contenidos.publicar")} />
    </>
  );
}
