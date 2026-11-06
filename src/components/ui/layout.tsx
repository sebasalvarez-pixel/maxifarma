import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  tone = "white",
  className,
  children,
  labelledBy,
}: {
  id?: string;
  tone?: "white" | "ice" | "navy";
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  const tones = {
    white: "bg-white",
    ice: "bg-ice",
    navy: "on-dark bg-navy-deep text-white",
  };
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 sm:py-24 lg:py-28", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]",
        dark ? "text-slate-brand" : "text-navy/70",
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-pulse" />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  dark,
  align = "left",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={cn(
          "mt-4 text-balance text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.5rem]",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 text-pretty text-lg leading-relaxed", dark ? "text-white/75" : "text-muted")}>{intro}</p>
      )}
    </div>
  );
}
