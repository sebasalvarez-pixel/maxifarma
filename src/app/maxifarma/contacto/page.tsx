import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, formatPhone } from "@/config/site";
import { getSiteSettings, settingsAddress } from "@/server/settings";
import { mailtoUrl, mapsEmbedUrl, mapsLinkUrl, telUrl, whatsappUrl } from "@/lib/links";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacte a ${site.legalName} en ${site.contact.address.city}, ${site.contact.address.region}: teléfonos, correos, WhatsApp y formulario.`,
  alternates: { canonical: "/maxifarma/contacto" },
};

export default async function ContactoPage() {
  const { contact: c } = await getSiteSettings();
  const address = settingsAddress(c);
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Estamos para atenderle."
        intro="Escríbanos, llámenos o visítenos. Para solicitudes institucionales use el formulario de cotización."
        crumbs={[{ label: "Contacto" }]}
      >
        <ButtonLink href={whatsappUrl("Hola MAXIFARMA, quisiera recibir información.", c.whatsapp)} external variant="light" size="lg">
          <MessageCircle aria-hidden className="h-5 w-5" /> WhatsApp
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-muted">
                <Phone aria-hidden className="h-4 w-4" /> Teléfonos
              </h2>
              {c.phones.map((p) => (
                <a key={p} href={telUrl(p)} className="mt-2 block text-xl font-bold text-navy hover:underline">
                  {formatPhone(p)}
                </a>
              ))}
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-muted">
                <Mail aria-hidden className="h-4 w-4" /> Correos
              </h2>
              {c.emails.map((e) => (
                <a key={e} href={mailtoUrl(e)} className="mt-2 block break-all text-lg font-semibold text-navy hover:underline">
                  {e}
                </a>
              ))}
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-muted">
                <MapPin aria-hidden className="h-4 w-4" /> Dirección
              </h2>
              <a href={mapsLinkUrl(address)} target="_blank" rel="noopener noreferrer" className="mt-2 block text-lg font-semibold text-navy hover:underline">
                {c.address.street}{c.address.neighborhood ? `, ${c.address.neighborhood}` : ""}
                <br />
                {c.address.city}, {c.address.region}
              </a>
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-muted">
                <Clock aria-hidden className="h-4 w-4" /> Horario de atención
              </h2>
              {c.businessHours ? (
                <p className="mt-2 text-ink">{c.businessHours}</p>
              ) : (
                <p className="mt-2 text-ink">Consulte nuestro horario por teléfono o WhatsApp.</p>
              )}
            </div>
            <div className="overflow-hidden rounded-xl border border-line">
              <iframe
                title={`Mapa: ${address}`}
                src={mapsEmbedUrl(address)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full border-0"
              />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-10">
            <h2 className="text-2xl font-bold text-navy">Envíenos un mensaje</h2>
            <p className="mb-8 mt-2 text-muted">Le responderemos por el medio que indique.</p>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
