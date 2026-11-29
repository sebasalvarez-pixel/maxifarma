import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/sections/auth-shell";
import { ResetRequestForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Recuperar contraseña", robots: { index: false } };

export default function RecuperarPage() {
  return (
    <AuthShell
      title="Recuperar contraseña"
      intro="Le enviaremos un enlace para crear una nueva contraseña."
      footer={<Link href="/maxifarma/ingresar" className="font-semibold text-navy hover:underline">Volver a ingresar</Link>}
    >
      <ResetRequestForm />
    </AuthShell>
  );
}
