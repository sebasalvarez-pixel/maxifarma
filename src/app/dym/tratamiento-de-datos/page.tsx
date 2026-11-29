import type { Metadata } from "next";
import { companyAddress, companyBySlug } from "@/config/group";
import { DataPolicy } from "@/components/ecosystem/data-policy";
import { DymPageHero } from "@/components/dym/ui";

export const metadata: Metadata = { title: "Política de tratamiento de datos", robots: { index: false, follow: true }, alternates: { canonical: "/dym/tratamiento-de-datos" } };

export default function DymPolicy() {
  const c = companyBySlug("dym");
  return (
    <>
      <DymPageHero kicker="Legal" title="Tratamiento de datos" />
      <section className="px-4 py-16 sm:px-6">
        <DataPolicy entity={c.legalName} nit={c.nit} address={companyAddress(c)} email={c.contact.emails[0]} accent="#0C3B54" />
      </section>
    </>
  );
}
