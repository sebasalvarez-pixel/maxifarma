import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FlaskConical, Settings2 } from "lucide-react";
import { authMode } from "@/server/auth/config";
import { demoSignIn } from "@/server/auth/actions";
import { AuthShell } from "@/components/sections/auth-shell";
import { SignInForm } from "@/components/forms/auth-forms";
import { Notice } from "@/components/ui/card";

export const metadata: Metadata = { title: "Ingresar", robots: { index: false } };

const demoUsers = [
  { id: "00000000-0000-4000-8000-000000000001", label: "Superadministrador", desc: "Acceso total, gestiona roles" },
  { id: "00000000-0000-4000-8000-000000000002", label: "Regente farmacéutico", desc: "Aprueba y publica contenidos" },
  { id: "00000000-0000-4000-8000-000000000003", label: "Comercial", desc: "Solicitudes e instituciones" },
  { id: "00000000-0000-4000-8000-000000000004", label: "Marketing", desc: "Redacta, no publica" },
  { id: "00000000-0000-4000-8000-000000000005", label: "Cliente", desc: "Mi cuenta (sin panel)" },
];

async function Content({ searchParams }: { searchParams: PageProps<"/maxifarma/ingresar">["searchParams"] }) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : undefined;
  const mode = authMode();
  return (
    <>
      {sp.error === "enlace" && (
        <p role="alert" className="mb-6 rounded-lg border border-[#efc9cd] bg-[#fdf3f4] p-3 text-sm text-danger">
          El enlace expiró o no es válido. Solicite uno nuevo.
        </p>
      )}
      {mode === "supabase" && <SignInForm next={next} />}
      {mode === "demo" && (
        <>
          <Notice tone="warning" title="Modo desarrollo" icon={<FlaskConical className="h-5 w-5" />}>
            Supabase aún no está conectado. Elija un usuario de demostración para revisar el panel por rol. Este acceso no existe en
            producción.
          </Notice>
          <ul className="mt-6 space-y-2">
            {demoUsers.map((u) => (
              <li key={u.id}>
                <form action={demoSignIn}>
                  <input type="hidden" name="userId" value={u.id} />
                  <button className="flex w-full items-center justify-between rounded-lg border border-line px-4 py-3 text-left transition-colors hover:border-navy hover:bg-ice">
                    <span>
                      <span className="block font-semibold text-navy">{u.label}</span>
                      <span className="block text-sm text-muted">{u.desc}</span>
                    </span>
                    <span className="text-sm font-semibold text-navy">Entrar →</span>
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </>
      )}
      {mode === "none" && (
        <Notice title="Acceso pendiente de configuración" icon={<Settings2 className="h-5 w-5" />}>
          El inicio de sesión se habilita al configurar Supabase (variables NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY).
        </Notice>
      )}
    </>
  );
}

export default function IngresarPage({ searchParams }: PageProps<"/maxifarma/ingresar">) {
  return (
    <AuthShell
      title="Ingresar"
      intro="Acceda a su cuenta para consultar pedidos, cotizaciones y datos de su institución."
      footer={
        <>
          ¿No tiene cuenta?{" "}
          <Link href="/maxifarma/registro" className="font-semibold text-navy hover:underline">
            Crear cuenta
          </Link>
        </>
      }
    >
      <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-ice" />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}
