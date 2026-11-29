import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/sections/auth-shell";
import { SignUpForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Crear cuenta", robots: { index: false } };

export default function RegistroPage() {
  return (
    <AuthShell
      title="Crear cuenta"
      intro="Regístrese para comprar en línea, guardar sus datos y, si representa una institución, solicitar acceso institucional."
      footer={
        <>
          ¿Ya tiene cuenta?{" "}
          <Link href="/maxifarma/ingresar" className="font-semibold text-navy hover:underline">
            Ingresar
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthShell>
  );
}
