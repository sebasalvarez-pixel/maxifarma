"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { Check, Info } from "lucide-react";
import type { DymLineContent } from "@/config/dym";
import type { DymLine } from "@/server/leads/schema";
import { cn } from "@/lib/utils";

/**
 * Presentación interactiva del portafolio (patrón de pestañas accesible:
 * flechas, Inicio/Fin). Cada línea tiene URL propia (?linea=) para compartirla.
 */
export function PortfolioExplorer({ lines, initial }: { lines: DymLineContent[]; initial?: DymLine }) {
  const [current, setCurrent] = useState<DymLine>(initial && lines.some((l) => l.key === initial) ? initial : lines[0].key);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = lines.findIndex((l) => l.key === current);
  const line = lines[idx];

  const select = (i: number, focus = false) => {
    const next = lines[(i + lines.length) % lines.length];
    setCurrent(next.key);
    window.history.replaceState(null, "", `?linea=${next.key}`);
    if (focus) tabs.current[(i + lines.length) % lines.length]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: idx + 1, ArrowRight: idx + 1, ArrowUp: idx - 1, ArrowLeft: idx - 1, Home: 0, End: lines.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
      <div role="tablist" aria-label="Líneas del portafolio" aria-orientation="vertical" onKeyDown={onKey} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {lines.map((l, i) => {
          const on = l.key === current;
          return (
            <button
              key={l.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${l.key}`}
              aria-selected={on}
              aria-controls={`panel-${l.key}`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "group relative flex min-w-[15rem] shrink-0 items-start gap-4 rounded-[3px] border px-4 py-4 text-left transition-all lg:min-w-0",
                on ? "border-dym-petrol bg-dym-petrol text-white shadow-[0_18px_30px_-20px_rgb(12_59_84/0.8)]" : "border-dym-line bg-white text-dym-ink hover:border-dym-petrol/40",
              )}
            >
              <span className={cn("font-[family-name:var(--font-display-dym)] text-2xl font-bold leading-none", on ? "text-dym-lime" : "text-dym-sky")}>{l.code}</span>
              <span>
                <span className="block font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase leading-tight tracking-wide">{l.title}</span>
                <span className={cn("mt-1 block text-sm leading-snug", on ? "text-white/70" : "text-dym-muted")}>{l.short}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={line.key}
        role="tabpanel"
        id={`panel-${line.key}`}
        aria-labelledby={`tab-${line.key}`}
        tabIndex={0}
        className="motion-safe:animate-fade-up rounded-[3px] border border-dym-line bg-white"
      >
        <div className="on-dark dym-stripes relative overflow-hidden bg-dym-petrol px-6 py-10 text-white sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Línea {line.code.slice(1).padStart(2, "0")}</p>
          <h2 className="mt-3 font-[family-name:var(--font-display-dym)] text-4xl font-bold uppercase leading-none sm:text-5xl">{line.title}</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-white/85">{line.description}</p>
        </div>

        <div className="space-y-10 px-6 py-10 sm:px-10">
          {line.products && (
            <section aria-label="Productos de la línea">
              <h3 className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">Productos de la línea</h3>
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {line.products.map((p) => (
                  <li key={p} className="flex items-center gap-2 rounded-[3px] border border-dym-line px-3 py-2.5 font-[family-name:var(--font-display-dym)] font-semibold uppercase tracking-wide text-dym-petrol">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-dym-sky" /> {p}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {line.features && (
            <ul className={cn("grid gap-3", line.features.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
              {line.features.map((f) => (
                <li key={f.title} className="border-t-[3px] border-dym-sky bg-dym-mist px-5 py-5">
                  <p className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">{f.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-dym-muted">{f.text}</p>
                </li>
              ))}
            </ul>
          )}

          {line.specialties && (
            <section>
              <h3 className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">Especialidades que atendemos</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {line.specialties.map((s) => (
                  <li key={s} className="rounded-[3px] bg-dym-petrol px-3 py-1.5 font-[family-name:var(--font-display-dym)] font-semibold uppercase tracking-wide text-white">{s}</li>
                ))}
              </ul>
            </section>
          )}

          {line.certifications && (
            <section>
              <h3 className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">Certificaciones de los productos aliados</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {line.certifications.map((c) => (
                  <li key={c.code} className="border-t-[3px] border-dym-lime bg-dym-petrol px-5 py-4 text-white">
                    <p className="font-[family-name:var(--font-display-dym)] text-2xl font-bold">{c.code}</p>
                    <p className="mt-1 text-xs text-white/70">{c.name}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {line.brands && (
            <section>
              <h3 className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">Marcas aliadas</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {line.brands.map((b) => (
                  <li key={b} className="rounded-[3px] border border-dym-line bg-white px-3 py-1.5 text-sm font-semibold text-dym-ink">{b}</li>
                ))}
              </ul>
              {line.brandsNote && <p className="mt-3 text-xs text-dym-muted">{line.brandsNote}</p>}
            </section>
          )}

          {line.commitment && (
            <p className="flex items-start gap-3 border-l-[3px] border-dym-lime bg-dym-petrol px-5 py-4 font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-white">
              <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-dym-lime" /> {line.commitment}
            </p>
          )}

          {line.note && (
            <p className="flex gap-2 rounded-[3px] bg-dym-mist p-4 text-xs leading-relaxed text-dym-muted">
              <Info aria-hidden className="h-4 w-4 shrink-0" /> {line.note}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-dym-line pt-8">
            <Link
              href={`/dym/contacto?linea=${line.key}#cotizacion`}
              className="inline-flex h-12 items-center rounded-[3px] bg-dym-lime px-6 font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol transition-colors hover:bg-[#9fcb52]"
            >
              Cotizar esta línea
            </Link>
            <span className="text-sm text-dym-muted">Indique referencias, cantidades y fecha requerida.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
