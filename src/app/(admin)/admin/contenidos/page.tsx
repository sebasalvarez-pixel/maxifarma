import { redirect } from "next/navigation";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export default function ContenidosPage() {
  redirect("/admin/contenidos/articulos");
}
