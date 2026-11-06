"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { PulseLine } from "@/components/brand/pulse-line";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  id: string;
  eyebrow?: string;
  title: string;
  body?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
}

const INTERVAL = 6500;

/**
 * Carrusel principal (banners gestionados desde /admin). Accesible: pausa
 * automática al pasar el mouse o enfocar, botón de pausa (WCAG 2.2.2),
 * navegación con flechas y sin autoavance con movimiento reducido.
 */
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const reduced = useRef(false);
  const n = slides.length;
  const go = useCallback((to: number) => setI(((to % n) + n) % n), [n]);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (n < 2 || !playing || hovered || reduced.current) return;
    const t = setTimeout(() => go(i + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [i, n, playing, hovered, go]);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados"
      className="on-dark relative grid h-full overflow-hidden rounded-xl bg-navy text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-navy-soft blur-3xl" />
      <PulseLine className="absolute bottom-10 left-0 hidden h-20 text-pulse/60 sm:block" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img aria-hidden src="/branding/maxifarma-isotipo.svg" alt="" className="absolute right-10 top-1/2 hidden h-40 w-auto -translate-y-1/2 rounded-2xl bg-white p-6 shadow-2xl motion-safe:animate-float lg:block xl:h-48" />

      {slides.map((s, idx) => (
        <div
          key={s.id}
          role="group"
          aria-roledescription="diapositiva"
          aria-label={`${idx + 1} de ${n}`}
          aria-hidden={idx !== i}
          inert={idx !== i}
          className={cn(
            "relative col-start-1 row-start-1 flex min-h-[22rem] flex-col justify-center px-7 pb-20 pt-10 transition-all duration-700 ease-out sm:min-h-[26rem] sm:px-12 lg:pr-72",
            idx === i ? "z-10 translate-x-0 opacity-100" : "pointer-events-none translate-x-6 opacity-0",
          )}
        >
          {s.eyebrow && <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-brand">{s.eyebrow}</p>}
          <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">{s.title}</h2>
          {s.body && <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/80 sm:text-lg">{s.body}</p>}
          {s.ctaLabel && s.ctaHref && (
            <Link href={s.ctaHref} className="group/cta mt-7 inline-flex h-12 w-fit items-center gap-2 rounded-lg bg-white px-6 font-semibold text-navy transition-colors hover:bg-ice">
              {s.ctaLabel} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
            </Link>
          )}
        </div>
      ))}

      {n > 1 && (
        <div className="absolute bottom-5 left-7 right-7 z-20 flex items-center gap-3 sm:left-12">
          <div className="flex gap-2" role="group" aria-label="Seleccionar diapositiva">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => go(idx)}
                aria-label={`Ir a la diapositiva ${idx + 1}`}
                aria-current={idx === i}
                className={cn("h-2 rounded-full transition-all", idx === i ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70")}
              />
            ))}
          </div>
          <div className="ml-auto flex gap-1">
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pausar carrusel" : "Reanudar carrusel"} className="rounded-md p-2 text-white/80 hover:bg-white/10 hover:text-white">
              {playing ? <Pause aria-hidden className="h-4 w-4" /> : <Play aria-hidden className="h-4 w-4" />}
            </button>
            <button type="button" onClick={() => go(i - 1)} aria-label="Anterior" className="rounded-md p-2 text-white/80 hover:bg-white/10 hover:text-white">
              <ChevronLeft aria-hidden className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Siguiente" className="rounded-md p-2 text-white/80 hover:bg-white/10 hover:text-white">
              <ChevronRight aria-hidden className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
