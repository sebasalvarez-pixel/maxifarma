import type { ReactNode } from "react";
import { Container } from "@/components/ui/layout";
import { Isotype } from "@/components/brand/logo";

export function AuthShell({ title, intro, children, footer }: { title: string; intro?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <section className="bg-ice py-14 sm:py-20">
      <Container className="max-w-lg">
        <div className="rounded-xl border border-line bg-white p-7 shadow-[var(--shadow-card)] sm:p-10">
          <Isotype className="h-10" />
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-navy">{title}</h1>
          {intro && <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{intro}</p>}
          <div className="mt-8">{children}</div>
        </div>
        {footer && <div className="mt-6 text-center text-sm text-muted">{footer}</div>}
      </Container>
    </section>
  );
}
