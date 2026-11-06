import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Isotype } from "@/components/brand/logo";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getSiteSettings } from "@/server/settings";

export default async function NotFound() {
  const settings = await getSiteSettings();
  return (
    <>
      <Header />
      <main id="contenido" className="flex-1">
    <Container className="flex flex-col items-center py-32 text-center">
      <Isotype className="h-16" />
      <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-muted">Error 404</p>
      <h1 className="mt-3 text-4xl font-bold text-navy">No encontramos esta página</h1>
      <p className="mt-4 max-w-md text-muted">Es posible que la dirección haya cambiado. Puede volver al inicio o contactarnos.</p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Ir al inicio</ButtonLink>
        <ButtonLink href="/contacto" variant="secondary">Contacto</ButtonLink>
      </div>
    </Container>
      </main>
      <Footer settings={settings} />
    </>
  );
}
