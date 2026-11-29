import type { Metadata } from "next";
import { Suspense } from "react";
import { PqrsForm } from "@/components/ecosystem/group-forms";

export const metadata: Metadata = { title: "PQRS: peticiones, quejas, reclamos y sugerencias", alternates: { canonical: "/pqrs" } };

async function Form({ searchParams }: { searchParams: PageProps<"/pqrs">["searchParams"] }) {
  const e = (await searchParams).empresa;
  return <PqrsForm brand={typeof e === "string" ? e : undefined} />;
}

export default function Page({ searchParams }: PageProps<"/pqrs">) {
  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 lg:pt-36">
      <div className="mx-auto max-w-3xl">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-mx-bronze-ink"><span aria-hidden className="h-0.5 w-8 bg-current" />MAXAR Holding Group</p>
        <h1 className="mt-5 font-[family-name:var(--font-display-maxar)] text-4xl font-semibold tracking-[-0.03em] text-mx-ink sm:text-5xl">Peticiones, quejas, reclamos y sugerencias</h1>
        <p className="mt-5 text-lg leading-relaxed text-mx-muted">Radique su solicitud para cualquier empresa del grupo. Recibirá un número de radicado para su seguimiento.</p>
        <div className="mt-10 rounded-md border border-mx-stone bg-white p-6 sm:p-10">
          <Suspense fallback={<div className="h-96 animate-pulse rounded bg-mx-ivory" aria-busy="true" />}>
            <Form searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
