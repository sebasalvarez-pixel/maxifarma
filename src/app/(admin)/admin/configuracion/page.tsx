import type { Metadata } from "next";
import { requireStaff } from "@/server/auth/session";
import { getSettingsRows } from "@/server/admin/queries";
import { DEFAULT_SETTINGS, type AssetsSettings, type ContactSettings, type SocialSettings } from "@/server/settings";
import { AdminPageHeader, fmtDate } from "@/components/admin/ui";
import { SettingsForm } from "./settings-form";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Configuración" };

export default async function ConfiguracionPage() {
  const user = await requireStaff("configuracion.gestionar");
  const rows = await getSettingsRows(user);
  const get = <T,>(k: string, d: T) => ({ ...d, ...((rows.find((r) => r.key === k)?.value as T) ?? {}) });
  const updated = rows.map((r) => r.updated_at).sort().at(-1);
  return (
    <>
      <AdminPageHeader
        title="Configuración"
        description={`Datos corporativos visibles en el sitio. Confirme cada dato antes de publicar.${updated ? ` Última modificación: ${fmtDate(updated)}.` : ""}`}
      />
      <SettingsForm
        contact={get<ContactSettings>("site.contact", DEFAULT_SETTINGS.contact)}
        social={get<SocialSettings>("site.social", DEFAULT_SETTINGS.social)}
        assets={get<AssetsSettings>("site.assets", DEFAULT_SETTINGS.assets)}
      />
    </>
  );
}
