import { ArrowRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Isotype } from "@/components/brand/logo";
import { whatsappUrl } from "@/lib/links";
import { getSiteSettings } from "@/server/settings";

export async function CtaBand({
  title = "¿Su institución necesita un aliado farmacéutico?",
  text = "Cuéntenos su requerimiento. Un asesor institucional revisará su solicitud y le responderá.",
}: {
  title?: string;
  text?: string;
}) {
  const { contact } = await getSiteSettings();
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-xl border border-line bg-ice px-6 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16">
          <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_60%)]" />
          <div className="relative max-w-2xl">
            <Isotype className="mb-6 h-12" />
            <h2 className="text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg text-muted">{text}</p>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <ButtonLink href="/maxifarma/cotizar" size="lg">
              Solicitar cotización <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={whatsappUrl("Hola MAXIFARMA, quisiera recibir asesoría institucional.", contact.whatsapp)} external variant="secondary" size="lg">
              <MessageCircle aria-hidden className="h-4 w-4" /> WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
