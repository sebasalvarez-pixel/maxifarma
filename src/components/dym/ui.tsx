import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Etiqueta de sección como en el brochure: número en recuadro lima + texto espaciado. */
export function DymKicker({ n, children, light }: { n?: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em]", light ? "text-white/70" : "text-dym-muted")}>
      {n && <span className="inline-flex h-5 min-w-7 items-center justify-center rounded-[2px] bg-dym-lime px-1 text-[0.6875rem] font-bold tracking-normal text-dym-petrol">{n}</span>}
      {children}
    </p>
  );
}

export function DymTitle({ as: Tag = "h2", children, light, className, id }: { as?: "h1" | "h2" | "h3"; children: ReactNode; light?: boolean; className?: string; id?: string }) {
  return (
    <Tag id={id} className={cn("mt-4 font-[family-name:var(--font-display-dym)] font-bold uppercase leading-[0.98] tracking-[0.005em] [overflow-wrap:anywhere] hyphens-auto", light ? "text-white" : "text-dym-petrol", className)}>
      {children}
      <span aria-hidden className="mt-4 block h-1 w-14 bg-dym-lime" />
    </Tag>
  );
}

export function DymButton({ href, children, variant = "lime", className, external }: { href: string; children: ReactNode; variant?: "lime" | "petrol" | "outline" | "outline-light"; className?: string; external?: boolean }) {
  const styles = {
    lime: "bg-dym-lime text-dym-petrol hover:bg-[#9fcb52]",
    petrol: "bg-dym-petrol text-white hover:bg-dym-petrol-3",
    outline: "border border-dym-petrol/25 text-dym-petrol hover:border-dym-petrol hover:bg-dym-mist",
    "outline-light": "border border-white/35 text-white hover:border-white hover:bg-white/10",
  };
  const cls = cn(
    "group inline-flex h-12 items-center gap-2 rounded-[3px] px-6 font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide transition-colors active:scale-[0.98]",
    styles[variant],
    className,
  );
  return external ? (
    <a href={href} className={cls} target={href.endsWith(".pdf") ? undefined : "_blank"} rel="noopener noreferrer" download={href.endsWith(".pdf") ? "" : undefined}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function DymPageHero({ kicker, title, intro, children }: { kicker: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="on-dark dym-stripes relative overflow-hidden bg-dym-petrol text-white">
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="max-w-3xl motion-safe:animate-fade-up">
          <DymKicker light>{kicker}</DymKicker>
          <DymTitle as="h1" light className="text-5xl sm:text-6xl lg:text-7xl">
            {title}
          </DymTitle>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
