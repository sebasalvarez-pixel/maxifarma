import Link from "next/link";
import { companies, holding } from "@/config/group";
import { formatPhone } from "@/config/site";
import { mailtoUrl, telUrl } from "@/lib/links";
import { MaxarWordmark } from "./wordmark";
import { TextSizeControl } from "@/components/ecosystem/text-size";

export function MaxarFooter() {
  return (
    <footer className="on-dark bg-mx-ink text-mx-ivory">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-16 sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <MaxarWordmark className="h-11" />
            <p className="mt-8 max-w-sm font-[family-name:var(--font-display-maxar)] text-3xl font-semibold leading-tight text-white">{holding.claim}</p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-mx-bronze">{holding.tagline}</p>
            <p className="mt-6 text-sm text-white/60">{holding.contact.hours}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-mx-ivory/50">El grupo</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {[["El grupo", "/#grupo"], ["Empresas", "/#empresas"], ["Propósito", "/#proposito"], ["Valores", "/#valores"], ["Contacto", "/#contacto"]].map(([l, h]) => (
                  <li key={h}><a href={h} className="text-mx-ivory/75 hover:text-mx-ivory">{l}</a></li>
                ))}
              </ul>
            </div>
            {companies.map((c) => (
              <div key={c.slug}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-mx-ivory/50">{c.shortName}</h2>
                <ul className="mt-5 space-y-3 text-sm">
                  <li><Link href={c.href} className="font-semibold text-mx-ivory hover:text-mx-bronze">Visitar sitio →</Link></li>
                  {c.contact.phones.map((p) => (
                    <li key={p}><a href={telUrl(p)} className="text-mx-ivory/75 hover:text-mx-ivory">{formatPhone(p)}</a></li>
                  ))}
                  {c.contact.emails.slice(0, 1).map((e) => (
                    <li key={e}><a href={mailtoUrl(e)} className="break-all text-mx-ivory/75 hover:text-mx-ivory">{e}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-mx-ivory/10 pt-8 text-xs text-mx-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>© 2026 {holding.name}. {holding.hq.city}, {holding.hq.region}, {holding.hq.country}.</p>
            <TextSizeControl tone="dark" className="text-mx-ivory/70" />
          </div>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/noticias" className="hover:text-white">Noticias</Link>
            <Link href="/pqrs" className="hover:text-white">PQRS</Link>
            <Link href="/linea-etica" className="hover:text-white">Línea ética</Link>
            <Link href="/tratamiento-de-datos" className="hover:text-white">Política de tratamiento de datos</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
