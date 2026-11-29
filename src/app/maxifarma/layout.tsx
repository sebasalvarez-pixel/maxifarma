import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { GroupBar } from "@/components/ecosystem/group-bar";
import { companyBySlug } from "@/config/group";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/config/site";
import { getSiteSettings } from "@/server/settings";
import { getCategories } from "@/server/catalog/repository";

export const metadata: Metadata = {
  title: { default: `${site.legalName} — Soluciones farmacéuticas`, template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: site.shortName,
  icons: { icon: "/branding/maxifarma-isotipo.svg" },
  alternates: { canonical: "/maxifarma" },
  openGraph: { type: "website", locale: "es_CO", siteName: site.legalName, title: site.tagline, description: site.description, url: "/maxifarma" },
};

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  // Configuración editable desde /admin (cacheada; se invalida al guardar).
  const settings = await getSiteSettings();
  const c = settings.contact;
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-[100] rounded-lg bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <GroupBar current="maxifarma" />
      <Header
        contact={{ phone: c.phones[0], email: c.emails[0], city: c.address.city, region: c.address.region }}
        categories={getCategories().map(({ slug, name }) => ({ slug, name }))}
      />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} />
      <WhatsAppFab title="MAXIFARMA · ¿En qué podemos ayudarle?" services={companyBySlug("maxifarma").whatsappServices} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.legalName,
          url: new URL("/maxifarma", site.url).toString(),
          logo: new URL("/branding/maxifarma-logo-original.svg", site.url).toString(),
          foundingDate: String(site.foundedYear),
          parentOrganization: { "@type": "Organization", name: "MAXAR Holding Group", url: site.url },
          email: c.emails[0],
          telephone: `+57${c.phones[0]}`,
          address: {
            "@type": "PostalAddress",
            streetAddress: c.address.street,
            addressLocality: c.address.city,
            addressRegion: c.address.region,
            addressCountry: "CO",
          },
          ...(Object.values(settings.social).some(Boolean) ? { sameAs: Object.values(settings.social).filter(Boolean) } : {}),
        }}
      />
    </>
  );
}
