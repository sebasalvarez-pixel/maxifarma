import type { Metadata } from "next";
import { AuthShell } from "@/components/sections/auth-shell";
import { UpdatePasswordForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Nueva contraseña", robots: { index: false } };

export default function RestablecerPage() {
  return (
    <AuthShell title="Nueva contraseña" intro="Defina una contraseña segura para su cuenta.">
      <UpdatePasswordForm />
    </AuthShell>
  );
}
