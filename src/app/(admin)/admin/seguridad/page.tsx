import type { Metadata } from "next";
import { ShieldCheck, ShieldAlert } from "lucide-react";
import { requireStaff } from "@/server/auth/session";
import { staffMfaRequired } from "@/server/auth/config";
import { AdminPageHeader } from "@/components/admin/ui";
import { Notice } from "@/components/ui/card";
import { MfaEnroll } from "./mfa-enroll";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Seguridad" };

export default async function SeguridadPage({ searchParams }: PageProps<"/admin/seguridad">) {
  const user = await requireStaff(undefined, { allowWithoutMfa: true });
  const required = (await searchParams).requerido === "1";
  return (
    <>
      <AdminPageHeader title="Seguridad de mi cuenta" description="Verificación en dos pasos (MFA) con aplicación de autenticación." />
      {required && !user.mfaEnrolled && (
        <Notice tone="warning" title="Configure la verificación en dos pasos para continuar" icon={<ShieldAlert className="h-5 w-5" />} className="mb-6">
          El personal interno debe proteger su cuenta con un segundo factor antes de acceder al panel.
        </Notice>
      )}
      <div className="max-w-xl rounded-lg border border-line bg-white p-6">
        {user.demo ? (
          <p className="text-sm text-muted">En modo desarrollo la verificación en dos pasos no aplica. Con Supabase conectado, aquí se configura el código QR.</p>
        ) : user.mfaEnrolled ? (
          <p className="flex items-center gap-2 font-semibold text-success">
            <ShieldCheck aria-hidden className="h-5 w-5" /> Verificación en dos pasos activa.
          </p>
        ) : (
          <MfaEnroll />
        )}
        <p className="mt-6 border-t border-line pt-4 text-xs text-muted">
          Política: {staffMfaRequired() ? "obligatoria para personal interno." : "opcional (REQUIRE_STAFF_MFA=false)."}
        </p>
      </div>
    </>
  );
}
