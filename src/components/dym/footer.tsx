import Image from "next/image";
import Link from "next/link";
import { companyAddress, companyBySlug } from "@/config/group";
import { formatPhone } from "@/config/site";
import { dym, dymNav } from "@/config/dym";
import { mailtoUrl, mapsLinkUrl, telUrl } from "@/lib/links";
import { SupervisionBlock } from "@/components/ecosystem/supervision";

export function DymFooter() {
  const c = companyBySlug("dym");
  return (
    <footer className="on-dark relative overflow-hidden bg-dym-petrol-3 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Image src={c.logo.src} alt="D&M Dotaciones Médicas y Suministros S.A.S." width={640} height={240} className="h-14 w-auto" />
            <p className="mt-6 max-w-sm italic text-white/75">«{dym.concept}»</p>
            <p className="mt-6 text-sm text-white/55">
              {c.legalName}
              <br />
              NIT {c.nit}
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-lime">Navegación</h2>
            <ul className="mt-4 space-y-2.5 text-white/80">
              {dymNav.map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
              ))}
              <li><a href={dym.portfolioPdf.url} download className="hover:text-white">Descargar portafolio (PDF)</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-lime">Contacto</h2>
            <ul className="mt-4 space-y-2.5 text-white/80">
              {c.contact.phones.map((p) => (
                <li key={p}><a href={telUrl(p)} className="hover:text-white">{formatPhone(p)}</a></li>
              ))}
              <li><a href={mailtoUrl(c.contact.emails[0])} className="break-all hover:text-white">{c.contact.emails[0]}</a></li>
              <li><a href={mapsLinkUrl(companyAddress(c))} target="_blank" rel="noopener noreferrer" className="hover:text-white">{c.contact.address.street}, {c.contact.address.neighborhood}<br />{c.contact.address.city}, {c.contact.address.region} — Colombia</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14">
          <SupervisionBlock brand="dym" />
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {c.legalName.replace(/\.$/, "")}. Empresa de{" "}
            <Link href="/" className="font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline">MAXAR Holding Group</Link>.
          </p>
          <Link href="/dym/tratamiento-de-datos" className="hover:text-white">Política de tratamiento de datos</Link>
        </div>
      </div>
    </footer>
  );
}
