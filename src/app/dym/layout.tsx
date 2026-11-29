import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { GroupBar } from "@/components/ecosystem/group-bar";
import { DymHeader } from "@/components/dym/header";
import { DymFooter } from "@/components/dym/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { JsonLd } from "@/components/seo/json-ld";
import { companyBySlug, holding } from "@/config/group";
import { dym } from "@/config/dym";

const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const barlowCondensed = Barlow_Condensed({ variable: "--font-barlow-condensed", subsets: ["latin"], weight: ["600", "700"], display: "swap" });

const c = companyBySlug("dym");

export const metadata: Metadata = {
  title: { default: `${c.legalName} — Portafolio de productos y servicios`, template: `%s | D&M Dotaciones Médicas y Suministros` },
  description: dym.intro,
  applicationName: "D&M Dotaciones Médicas y Suministros",
  icons: { icon: "/brands/dym/icon.png" },
  alternates: { canonical: "/dym" },
  openGraph: { type: "website", locale: "es_CO", siteName: c.legalName, title: `${c.legalName}`, description: `«${dym.concept}» ${dym.intro}`, url: "/dym" },
};

export default function DymLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${barlow.variable} ${barlowCondensed.variable} bg-white font-[family-name:var(--font-body-dym)] text-dym-ink`}>
      <a href="#contenido" className="sr-only z-[100] rounded bg-dym-petrol px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Saltar al contenido
      </a>
      <GroupBar current="dym" tone="dark" />
      <DymHeader />
      <main id="contenido">{children}</main>
      <DymFooter />
      <WhatsAppFab number={c.contact.whatsapp} message="Hola D&M, quisiera información sobre su portafolio." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: c.legalName,
          taxID: c.nit,
          url: new URL("/dym", holding.url).toString(),
          logo: new URL(c.logo.src, holding.url).toString(),
          slogan: dym.concept,
          email: c.contact.emails[0],
          telephone: `+57${c.contact.phones[0]}`,
          address: { "@type": "PostalAddress", streetAddress: c.contact.address.street, addressLocality: c.contact.address.city, addressRegion: c.contact.address.region, addressCountry: "CO" },
          parentOrganization: { "@type": "Organization", name: holding.name, url: holding.url },
        }}
      />
    </div>
  );
}
