import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Newspaper } from "lucide-react";
import { getPublishedPosts, POST_BRANDS, POST_CATEGORIES, postHref } from "@/server/content";
import { holding } from "@/config/group";

export const metadata: Metadata = {
  title: "Noticias y responsabilidad social",
  description: `Noticias institucionales y acciones de responsabilidad social de ${holding.name} y sus empresas.`,
  alternates: { canonical: "/noticias" },
};

const dateFmt = new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" });

export default async function NoticiasPage() {
  const posts = await getPublishedPosts();
  const social = posts.filter((p) => p.category === "responsabilidad_social");
  const news = posts.filter((p) => p.category !== "responsabilidad_social");
  return (
    <div className="pb-24 pt-32 lg:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-mx-bronze-ink"><span aria-hidden className="h-0.5 w-8 bg-current" />{holding.name}</p>
        <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-display-maxar)] text-4xl font-semibold tracking-[-0.03em] text-mx-ink sm:text-5xl">Noticias y responsabilidad social</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mx-muted">Lo que pasa en el grupo y en sus empresas: novedades institucionales y acciones con la región.</p>

        {posts.length === 0 ? (
          <div className="mt-14 flex flex-col items-center rounded-md border border-dashed border-mx-ink/20 bg-mx-ivory px-6 py-20 text-center">
            <Newspaper aria-hidden className="h-12 w-12 text-mx-ink/35" strokeWidth={1.25} />
            <h2 className="mt-5 font-[family-name:var(--font-display-maxar)] text-xl font-semibold text-mx-ink">Aún no hay publicaciones</h2>
            <p className="mt-2 max-w-md text-mx-muted">Las primeras noticias se publicarán cuando el equipo del grupo las apruebe desde el panel administrativo.</p>
          </div>
        ) : (
          <>
            {[
              { id: "noticias", title: "Noticias del grupo", items: news },
              { id: "responsabilidad-social", title: "Responsabilidad social", items: social },
            ]
              .filter((g) => g.items.length > 0)
              .map((g) => (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-t`} className="mt-16 scroll-mt-28">
                  <h2 id={`${g.id}-t`} className="border-b border-mx-stone pb-4 font-[family-name:var(--font-display-maxar)] text-2xl font-semibold text-mx-ink">{g.title}</h2>
                  <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {g.items.map((p) => (
                      <li key={p.slug}>
                        <Link href={postHref(p)} className="group flex h-full flex-col rounded-md border border-mx-stone bg-white p-6 transition-shadow hover:shadow-[0_24px_48px_-28px_rgb(15_32_64/0.45)]">
                          <p className="text-xs font-semibold uppercase tracking-wider text-mx-muted">
                            {POST_BRANDS[p.brand]} · {POST_CATEGORIES[p.category] ?? p.category}
                          </p>
                          <h3 className="mt-3 text-lg font-semibold leading-snug text-mx-ink group-hover:underline">{p.title}</h3>
                          {p.excerpt && <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-mx-muted">{p.excerpt}</p>}
                          <p className="mt-5 flex items-center justify-between text-sm text-mx-muted">
                            <time dateTime={p.published_at}>{dateFmt.format(new Date(p.published_at))}</time>
                            <ArrowUpRight aria-hidden className="h-4 w-4 text-mx-ink" />
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
          </>
        )}
      </div>
    </div>
  );
}
