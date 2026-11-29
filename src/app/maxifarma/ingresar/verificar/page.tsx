import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/sections/auth-shell";
import { MfaVerifyForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Verificación en dos pasos", robots: { index: false } };

async function Form({ searchParams }: { searchParams: PageProps<"/maxifarma/ingresar/verificar">["searchParams"] }) {
  const next = (await searchParams).next;
  return <MfaVerifyForm next={typeof next === "string" ? next : "/admin"} />;
}

export default function VerificarPage({ searchParams }: PageProps<"/maxifarma/ingresar/verificar">) {
  return (
    <AuthShell title="Verificación en dos pasos" intro="Por seguridad, el personal interno confirma su identidad con un código temporal.">
      <Suspense>
        <Form searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}
