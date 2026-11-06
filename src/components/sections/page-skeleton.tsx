import { Container } from "@/components/ui/layout";

/** Estado de carga con la misma geometría de PageHero: evita saltos de diseño al navegar. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Cargando contenido">
      <section className="bg-navy">
        <Container className="pb-20 pt-10 sm:pb-24 lg:pb-28 lg:pt-12">
          <div className="h-4 w-40 rounded-full bg-white/10" />
          <div className="mt-12 max-w-3xl space-y-4 motion-safe:animate-pulse">
            <div className="h-3 w-28 rounded-full bg-white/15" />
            <div className="h-12 w-4/5 rounded-xl bg-white/15" />
            <div className="h-5 w-3/5 rounded-full bg-white/10" />
          </div>
        </Container>
      </section>
      <Container className="grid gap-5 py-20 motion-safe:animate-pulse sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 rounded-[var(--radius-card)] bg-ice" />
        ))}
      </Container>
    </div>
  );
}
