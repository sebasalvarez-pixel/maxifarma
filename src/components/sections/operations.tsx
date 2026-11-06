import { Boxes, CalendarClock, ClipboardCheck, FileText, MessageCircle, ScanLine, ShieldCheck, Snowflake, Truck, Waypoints } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

const processSteps = [
  { icon: ClipboardCheck, title: "Solicitud", text: "La institución envía su requerimiento o solicitud de cotización." },
  { icon: ScanLine, title: "Validación", text: "Revisamos disponibilidad, requisitos regulatorios y condiciones." },
  { icon: Truck, title: "Despacho", text: "Coordinamos la entrega conservando las condiciones del producto." },
  { icon: MessageCircle, title: "Posventa", text: "Hacemos seguimiento y atendemos las novedades de la entrega." },
];

export function ProcessSection() {
  return (
    <Section labelledBy="process-title">
      <SectionHeading id="process-title" align="center" eyebrow="Cómo trabajamos" title="Un proceso claro para cada solicitud institucional." intro="Cada etapa tiene responsables y registro." />
      <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
        <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent md:block" />
        {processSteps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 110} className="relative text-center">
            <span className="relative mx-auto inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white">
              <s.icon aria-hidden className="h-6 w-6" strokeWidth={1.75} />
              <span className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-navy ring-1 ring-line">{i + 1}</span>
            </span>
            <h3 className="mt-6 text-lg font-bold text-navy">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-[16rem] text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

const capabilities = [
  { icon: Boxes, title: "Control por lote", text: "Cada unidad se gestiona con su lote y trazabilidad." },
  { icon: CalendarClock, title: "Vencimientos (FEFO)", text: "Sale primero lo que vence primero, cuando corresponde." },
  { icon: Snowflake, title: "Condiciones de conservación", text: "Almacenamiento y transporte según lo exige cada producto." },
  { icon: Waypoints, title: "Alcance nacional", text: "Capacidad de distribución en el territorio colombiano." },
  { icon: ShieldCheck, title: "Bloqueo de no conformes", text: "Producto vencido o en cuarentena no se despacha." },
  { icon: FileText, title: "Registro documental", text: "Movimientos y entregas con responsable y fecha." },
];

export function LogisticsSection() {
  return (
    <Section tone="ice" labelledBy="log-title">
      <SectionHeading id="log-title" eyebrow="Capacidades logísticas" title="Logística farmacéutica con control en cada movimiento." />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => (
          <Reveal as="li" key={c.title} delay={(i % 3) * 80}>
            <Card className="h-full">
              <c.icon aria-hidden className="h-6 w-6 text-navy" strokeWidth={1.75} />
              <h3 className="mt-5 font-bold text-navy">{c.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{c.text}</p>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
