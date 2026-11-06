import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

// Depende de la sesión del usuario: se renderiza por petición.
export const instant = false;

export const metadata: Metadata = { title: "Sin acceso" };

export default function SinAccesoPage() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <Lock aria-hidden className="mx-auto h-10 w-10 text-navy/40" />
      <h1 className="mt-4 text-2xl font-bold text-navy">Su rol no tiene acceso a este módulo</h1>
      <p className="mt-2 text-muted">Si lo necesita para su trabajo, solicite el permiso a un superadministrador.</p>
      <ButtonLink href="/admin" className="mt-6">Volver al inicio del panel</ButtonLink>
    </div>
  );
}
