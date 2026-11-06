import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Container, Eyebrow } from "@/components/ui/layout";
import { PulseLine } from "@/components/brand/pulse-line";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-navy-soft/60 blur-3xl" />
      <PulseLine className="absolute bottom-6 left-0 h-20 text-pulse/50" />
      <Container className="relative pb-20 pt-10 sm:pb-24 lg:pb-28 lg:pt-12">
        <Breadcrumbs items={crumbs} dark />
        <div className="mt-12 max-w-3xl motion-safe:animate-fade-up">
          {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem]">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl">{intro}</p>}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
