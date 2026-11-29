import type { Metadata } from "next";
import { Suspense } from "react";
import { Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { companyAddress, companyBySlug } from "@/config/group";
import { formatPhone } from "@/config/site";
import { dym } from "@/config/dym";
import { DYM_LINES, type DymLine } from "@/server/leads/schema";
import { mailtoUrl, mapsEmbedUrl, mapsLinkUrl, telUrl, whatsappUrl } from "@/lib/links";
import { DymButton, DymKicker, DymPageHero, DymTitle } from "@/components/dym/ui";
import { DymQuoteForm } from "@/components/ecosystem/dym-quote-form";

export const metadata: Metadata = {
  title: "Contacto y cotizaciones",
  description: "Solicite una cotización institucional: referencias, cantidades y fecha requerida. Neiva, Huila.",
  alternates: { canonical: "/dym/contacto" },
};

async function Quote({ searchParams }: { searchParams: PageProps<"/dym/contacto">["searchParams"] }) {
  const l = (await searchParams).linea;
  const pre = typeof l === "string" && l in DYM_LINES ? (l as DymLine) : undefined;
  return <DymQuoteForm key={pre ?? "none"} preselect={pre} />;
}

export default function ContactoDym({ searchParams }: PageProps<"/dym/contacto">) {
  const c = companyBySlug("dym");
  const address = companyAddress(c);
  return (
    <>
      <DymPageHero kicker="Contáctenos" title="Hablemos de su próximo suministro" intro="Indíquenos referencias, cantidades y fecha requerida. Nuestro equipo atenderá su solicitud y confirmará disponibilidad y tiempos de entrega." />
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_22rem] lg:px-8">
          <div id="cotizacion" className="scroll-mt-32">
            <DymKicker>Formulario</DymKicker>
            <DymTitle className="text-4xl sm:text-5xl">Solicitud de cotización institucional</DymTitle>
            <div className="mt-10">
              <Suspense fallback={<div className="h-[48rem] animate-pulse rounded bg-dym-mist" aria-busy="true" />}>
                <Quote searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
          <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
            <div className="bg-dym-petrol p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Celulares</p>
              {c.contact.phones.map((p) => (
                <a key={p} href={telUrl(p)} className="mt-2 flex items-center gap-2 font-mono text-xl hover:text-dym-lime">
                  <Phone aria-hidden className="h-4 w-4" /> {formatPhone(p)}
                </a>
              ))}
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Correo</p>
              <a href={mailtoUrl(c.contact.emails[0], "Solicitud de información")} className="mt-2 flex items-start gap-2 break-all hover:text-dym-lime">
                <Mail aria-hidden className="mt-1 h-4 w-4 shrink-0" /> {c.contact.emails[0]}
              </a>
              <a
                href={whatsappUrl("Hola D&M, quisiera solicitar una cotización.", c.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex h-11 items-center justify-center gap-2 rounded-[3px] bg-[#1f7a4d] font-semibold hover:bg-[#186640]"
              >
                <MessageCircle aria-hidden className="h-4 w-4" /> Escribir por WhatsApp
              </a>
            </div>
            <div className="border border-dym-line p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dym-muted">Sede</p>
              <a href={mapsLinkUrl(address)} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-start gap-2 font-semibold text-dym-petrol hover:underline">
                <MapPin aria-hidden className="mt-1 h-4 w-4 shrink-0" /> {c.contact.address.street}, {c.contact.address.neighborhood}, {c.contact.address.city}, {c.contact.address.region} — Colombia
              </a>
              <iframe title={`Mapa: ${address}`} src={mapsEmbedUrl(address)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-4 aspect-[4/3] w-full border-0" />
            </div>
            <div className="border border-dym-line p-6">
              <p className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">Portafolio</p>
              <p className="mt-1 text-sm text-dym-muted">{dym.portfolioPdf.label} · {dym.portfolioPdf.sizeKb} KB</p>
              <DymButton href={dym.portfolioPdf.url} external variant="outline" className="mt-4 w-full justify-center">
                <Download aria-hidden className="h-5 w-5" /> Descargar
              </DymButton>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
