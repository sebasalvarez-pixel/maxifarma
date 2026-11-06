import Link from "next/link";
import { Isotype } from "@/components/brand/logo";

export function SetupRequired() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-ice p-6">
      <div className="max-w-xl rounded-xl border border-line bg-white p-8 shadow-[var(--shadow-card)]">
        <Isotype className="h-10" />
        <h1 className="mt-6 text-2xl font-bold text-navy">Panel pendiente de configuración</h1>
        <p className="mt-3 text-muted">El panel administrativo necesita la base de datos y la autenticación de Supabase. Configure en el servidor:</p>
        <ul className="mt-4 space-y-1 rounded-lg bg-ice p-4 font-mono text-sm text-ink">
          <li>DATABASE_URL</li>
          <li>NEXT_PUBLIC_SUPABASE_URL</li>
          <li>NEXT_PUBLIC_SUPABASE_ANON_KEY</li>
        </ul>
        <p className="mt-4 text-sm text-muted">Los pasos detallados están en docs/SUPABASE.md.</p>
        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-navy hover:underline">← Volver al sitio</Link>
      </div>
    </div>
  );
}
