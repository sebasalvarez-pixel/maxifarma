import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MaxarHeader } from "@/components/maxar/header";
import { MaxarFooter } from "@/components/maxar/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { JsonLd } from "@/components/seo/json-ld";
import { companies, holding } from "@/config/group";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  icons: { icon: "/brands/maxar/icon.svg" },
  alternates: { canonical: "/" },
  openGraph: { title: `${holding.name} — ${holding.claim}`, description: holding.intro, url: "/" },
};

export default function MaxarLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} bg-mx-ivory font-[family-name:var(--font-body-maxar)] text-base text-mx-text`}>
      <a href="#contenido" className="sr-only z-[100] rounded-md bg-mx-ink px-5 py-3 font-semibold text-mx-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Saltar al contenido
      </a>
      <MaxarHeader />
      <main id="contenido">{children}</main>
      <MaxarFooter />
      <WhatsAppFab
        title="¿Con qué empresa desea hablar?"
        services={companies.map((c) => ({ label: c.shortName, hint: c.lines.slice(0, 3).join(" · "), message: `Hola ${c.shortName}, los contacto desde el portal de MAXAR Holding Group.`, number: c.contact.whatsapp }))}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: holding.name,
          url: holding.url,
          slogan: holding.claim,
          address: { "@type": "PostalAddress", addressLocality: holding.hq.city, addressRegion: holding.hq.region, addressCountry: "CO" },
          subOrganization: companies.map((c) => ({ "@type": "Organization", name: c.legalName, url: new URL(c.href, holding.url).toString() })),
        }}
      />
    </div>
  );
}
