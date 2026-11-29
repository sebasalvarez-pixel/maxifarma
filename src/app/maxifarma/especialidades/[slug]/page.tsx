import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Info } from "lucide-react";
import { specialties } from "@/config/content";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/card";
import { Section } from "@/components/ui/layout";
import { Icon } from "@/components/ui/icon";

export const generateStaticParams = () => specialties.map((s) => ({ slug: s.slug }));

const find = (slug: string) => specialties.find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/maxifarma/especialidades/[slug]">): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.summary, alternates: { canonical: `/maxifarma/especialidades/${s.slug}` } };
}

export default async function EspecialidadPage({ params }: PageProps<"/maxifarma/especialidades/[slug]">) {
  const s = find((await params).slug);
  if (!s) notFound();

  return (
    <>
      <PageHero eyebrow="Especialidades" title={s.title} intro={s.summary} crumbs={[{ label: "Especialidades", href: "/maxifarma/especialidades" }, { label: s.title }]} />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
          <article className="max-w-2xl space-y-6 text-lg leading-relaxed text-ink/85">
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Notice title="Importante" icon={<Info className="h-5 w-5" />} className="!mt-10">
              Si usted es paciente, consulte siempre a su médico tratante. MAXIFARMA no brinda orientación clínica a través de este sitio.
            </Notice>
            <div className="flex flex-wrap gap-3 pt-4">
              <ButtonLink href="/maxifarma/cotizar">
                Consulta institucional <ArrowRight aria-hidden className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/maxifarma/instituciones" variant="secondary">
                Portal para instituciones
              </ButtonLink>
            </div>
          </article>
          <aside aria-labelledby="otras-esp">
            <h2 id="otras-esp" className="text-sm font-bold uppercase tracking-[0.16em] text-muted">Otras especialidades</h2>
            <ul className="mt-5 space-y-1">
              {specialties.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/maxifarma/especialidades/${o.slug}`}
                    aria-current={o.slug === s.slug ? "page" : undefined}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold text-ink/80 transition-colors hover:bg-ice hover:text-navy aria-[current=page]:bg-navy aria-[current=page]:text-white"
                  >
                    <Icon name={o.icon} className="h-5 w-5" /> {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
