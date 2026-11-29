import Link from "next/link";
import { companies, holding } from "@/config/group";

export default function NotFound() {
  return (
    <main id="contenido" className="on-dark flex min-h-dvh flex-col items-center justify-center bg-mx-ink px-6 text-center text-mx-ivory">
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-mx-bronze">Error 404</p>
      <h1 className="mt-5 font-[family-name:var(--font-display-maxar)] text-5xl">No encontramos esta página</h1>
      <p className="mt-4 max-w-md text-mx-ivory/70">Es posible que la dirección haya cambiado. Elija a dónde ir:</p>
      <nav aria-label="Sitios del grupo" className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-md bg-mx-ivory px-5 py-3 font-semibold text-mx-ink">{holding.name}</Link>
        {companies.map((c) => (
          <Link key={c.slug} href={c.href} className="rounded-md border border-mx-ivory/25 px-5 py-3 font-semibold hover:border-mx-bronze">
            {c.shortName}
          </Link>
        ))}
      </nav>
    </main>
  );
}
