import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";
import { solutions } from "@/config/content";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));

const find = (slug: string) => solutions.find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/maxifarma/soluciones/[slug]">): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.summary, alternates: { canonical: `/maxifarma/soluciones/${s.slug}` } };
}

export default async function SolucionPage({ params }: PageProps<"/maxifarma/soluciones/[slug]">) {
  const s = find((await params).slug);
  if (!s) notFound();
  const others = solutions.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero eyebrow="Soluciones" title={s.title} intro={s.intro} crumbs={[{ label: "Soluciones", href: "/maxifarma/soluciones" }, { label: s.title }]}>
        <ButtonLink href={`/maxifarma/cotizar`} variant="light" size="lg">
          Solicitar asesoría <ArrowRight aria-hidden className="h-4 w-4" />
        </ButtonLink>
      </PageHero>

      <Section labelledBy="alcance">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading id="alcance" eyebrow="Alcance del servicio" title="Qué incluye." />
            <ul className="mt-10 space-y-4">
              {s.scope.map((item, i) => (
                <Reveal as="li" key={item} delay={i * 70} className="flex gap-4 rounded-xl border border-line bg-white p-5">
                  <CheckCircle2 aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-navy" strokeWidth={1.75} />
                  <span className="text-[1.0625rem] leading-relaxed text-ink">{item}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={120} className="lg:pt-16">
            <div className="on-dark relative overflow-hidden rounded-xl bg-navy p-8 text-white sm:p-10">
              <div aria-hidden className="bg-grid-dark absolute inset-0" />
              <div className="relative">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white text-navy">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-slate-brand">
                  <Users aria-hidden className="h-4 w-4" /> Dirigido a
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.audience.map((a) => (
                    <li key={a} className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/15">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="ice" labelledBy="compromisos">
        <SectionHeading id="compromisos" eyebrow="Nuestro compromiso" title="Cómo trabajamos." />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {s.commitments.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 80}>
              <Card className="h-full">
                <h3 className="text-lg font-bold text-navy">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section labelledBy="otras">
        <h2 id="otras" className="text-2xl font-bold text-navy">Otras soluciones</h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/maxifarma/soluciones/${o.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-semibold text-navy transition-colors hover:border-navy hover:bg-ice">
                <Icon name={o.icon} className="h-4 w-4" /> {o.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
