import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { site, formatPhone } from "@/config/site";
import { settingsAddress, type SiteSettings } from "@/server/settings";
import { solutions, specialties } from "@/config/content";
import { legalNav } from "@/config/navigation";
import { mailtoUrl, telUrl, whatsappUrl, mapsLinkUrl } from "@/lib/links";
import { Logo } from "@/components/brand/logo";
import { PulseLine } from "@/components/brand/pulse-line";
import { Container } from "@/components/ui/layout";
import { SupervisionBlock } from "@/components/ecosystem/supervision";

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[0.9375rem] text-white/70 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  const c = settings.contact;
  const socials = Object.entries(settings.social).filter(([, url]) => url);
  const year = 2026; // Fijo en build; se actualiza en cada despliegue. Evita fecha dinámica en el shell estático.
  return (
    <footer className="on-dark relative overflow-hidden bg-navy-deep text-white">
      <PulseLine animated={false} className="pointer-events-none absolute -top-2 left-0 h-24 text-white/[0.06]" />
      <Container className="relative pb-28 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {/* El logo original es azul: se presenta sobre placa blanca, sin recolorear. */}
            <div className="inline-flex rounded-xl bg-white p-4">
              <Logo className="h-20" />
            </div>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-white/70">{site.description}</p>
            <ul className="mt-8 space-y-3 text-[0.9375rem]">
              <li>
                <a href={mapsLinkUrl(settingsAddress(c))} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-white/80 hover:text-white">
                  <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-slate-brand" />
                  <span>
                    {c.address.street}{c.address.neighborhood ? `, ${c.address.neighborhood}` : ""}
                    <br />
                    {c.address.city}, {c.address.region}, Colombia
                  </span>
                </a>
              </li>
              {c.phones.map((p) => (
                <li key={p}>
                  <a href={telUrl(p)} className="flex items-center gap-3 text-white/80 hover:text-white">
                    <Phone aria-hidden className="h-5 w-5 text-slate-brand" /> {formatPhone(p)}
                  </a>
                </li>
              ))}
              {c.emails.map((e) => (
                <li key={e}>
                  <a href={mailtoUrl(e)} className="flex items-center gap-3 break-all text-white/80 hover:text-white">
                    <Mail aria-hidden className="h-5 w-5 shrink-0 text-slate-brand" /> {e}
                  </a>
                </li>
              ))}
              <li>
                <a href={whatsappUrl(undefined, c.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/80 hover:text-white">
                  <MessageCircle aria-hidden className="h-5 w-5 text-slate-brand" /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <FooterCol
              title="Compañía"
              links={[
                { label: "Nosotros", href: "/maxifarma/nosotros" },
                { label: "Instituciones", href: "/maxifarma/instituciones" },
                { label: "Productos", href: "/maxifarma/catalogo" },
                { label: "Recursos", href: "/maxifarma/recursos" },
                { label: "Contacto", href: "/maxifarma/contacto" },
                { label: "Solicitar cotización", href: "/maxifarma/cotizar" },
              ]}
            />
            <FooterCol title="Soluciones" links={solutions.map((s) => ({ label: s.title, href: `/maxifarma/soluciones/${s.slug}` }))} />
            <FooterCol title="Especialidades" links={specialties.map((s) => ({ label: s.title, href: `/maxifarma/especialidades/${s.slug}` }))} />
          </div>
        </div>

        {socials.length > 0 && (
          <ul className="mt-12 flex gap-6" aria-label="Redes sociales">
            {socials.map(([network, url]) => (
              <li key={network}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold capitalize text-white/70 hover:text-white">
                  {network}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-14">
          <SupervisionBlock brand="maxifarma" />
        </div>
        <div className="mt-8 border-t border-white/10 pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-white/55">
            La información de este sitio es institucional y no constituye recomendación médica, ni promoción de medicamentos de venta bajo
            fórmula médica. La indicación y prescripción corresponden exclusivamente al profesional de la salud.
          </p>
          <div className="mt-6 flex flex-col gap-4 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {site.legalName}. Todos los derechos reservados. Empresa de{" "}
              <Link href="/" className="font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline">
                MAXAR Holding Group
              </Link>
              .
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
