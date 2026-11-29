import type { Metadata } from "next";
import { companies, holding } from "@/config/group";
import { DataPolicy } from "@/components/ecosystem/data-policy";

export const metadata: Metadata = { title: "Política de tratamiento de datos", robots: { index: false, follow: true }, alternates: { canonical: "/tratamiento-de-datos" } };

export default function MaxarPolicy() {
  const ref = companies[0];
  return (
    <div className="px-5 pb-24 pt-36 sm:px-8">
      <h1 className="mx-auto max-w-3xl font-[family-name:var(--font-display-maxar)] text-4xl text-mx-ink sm:text-5xl">Política de tratamiento de datos</h1>
      <div className="mt-10">
        <DataPolicy entity={holding.name} address={`${holding.hq.city}, ${holding.hq.region}, ${holding.hq.country}`} email={ref.contact.emails[0]} accent="#0E1726" />
      </div>
    </div>
  );
}
