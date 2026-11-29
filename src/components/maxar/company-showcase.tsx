"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Company } from "@/config/group";
import { whatsappUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

/**
 * Selector interactivo de empresas: en escritorio el panel activo se amplía
 * (mouse, foco o clic) y muestra una vista previa real de su sitio que se
 * desplaza. En celular los paneles se apilan completos.
 */
export function CompanyShowcase({ companies, previews }: { companies: Company[]; previews: Record<string, string> }) {
  const [active, setActive] = useState(companies[0].slug);

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch">
      {companies.map((c) => {
        const on = active === c.slug;
        const dark = c.logo.onDark;
        return (
          <article
            key={c.slug}
            onMouseEnter={() => setActive(c.slug)}
            onFocusCapture={() => setActive(c.slug)}
            onClick={() => setActive(c.slug)}
            className={cn(
              "group relative flex min-w-0 flex-col overflow-hidden rounded-[6px] text-white shadow-[0_30px_60px_-40px_rgb(15_32_64/0.7)] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex-1",
              on ? "lg:grow-[1.75]" : "lg:grow",
            )}
            style={{ background: c.colors.primary }}
          >
            {/* Foto real de la empresa */}
            <div className="relative h-72 shrink-0 overflow-hidden sm:h-80 lg:h-[19rem]">
              {c.photo && (
                <Image src={c.photo} alt={`Equipo y sede de ${c.shortName}`} fill sizes="(min-width: 1024px) 60vw, 100vw" className={cn("object-cover transition-transform duration-1000 ease-out", on ? "scale-[1.03]" : "scale-100")} />
              )}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
              <div className={cn("absolute bottom-5 left-6 rounded-[5px] p-3 shadow-lg sm:left-8", dark ? "" : "bg-white")} style={dark ? { background: c.colors.primary } : undefined}>
                <Image src={c.logo.src} alt={c.legalName} width={c.logo.width} height={c.logo.height} unoptimized={c.logo.src.endsWith(".svg")} className={dark ? "h-11 w-auto" : "h-16 w-auto"} />
              </div>
              <span className="absolute right-5 top-5 rounded-full bg-black/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">{c.unit}</span>
            </div>

            <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8 lg:flex-row">
              <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="font-[family-name:var(--font-display-maxar)] text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">{c.legalName}</h3>
                <p className="mt-2 italic text-white/85">«{c.tagline}»</p>
                <p className={cn("mt-4 leading-relaxed text-white/75 transition-opacity duration-500", on ? "opacity-100" : "lg:line-clamp-3 lg:opacity-80")}>{c.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.lines.map((l) => (
                    <li key={l} className="rounded-[3px] bg-white/12 px-2.5 py-1 text-sm font-semibold">{l}</li>
                  ))}
                </ul>
              </div>

              {/* Vista previa del sitio de la empresa */}
              <Link
                href={c.href}
                aria-label={`Vista previa del sitio de ${c.shortName}`}
                className={cn(
                  "relative hidden shrink-0 overflow-hidden rounded-[5px] bg-white shadow-2xl ring-1 ring-black/10 transition-all duration-700 sm:block lg:w-[17rem]",
                  on ? "lg:translate-y-0 lg:opacity-100" : "lg:pointer-events-none lg:w-0 lg:translate-y-6 lg:opacity-0",
                )}
              >
                <span className="flex h-7 items-center gap-1.5 border-b border-black/10 bg-[#f1f3f6] px-3">
                  <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                  <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                  <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                  <span className="ml-2 truncate text-[0.625rem] text-black/50">maxarholding.com{c.href}</span>
                </span>
                <span className="relative block h-56 overflow-hidden sm:h-64 lg:h-[19rem]">
                  <Image
                    src={previews[c.slug]}
                    alt=""
                    width={800}
                    height={1875}
                    sizes="(min-width: 1024px) 272px, 100vw"
                    className="absolute inset-x-0 top-0 w-full translate-y-0 transition-transform duration-[6000ms] ease-in-out group-hover:-translate-y-[calc(100%-19rem)]"
                  />
                </span>
              </Link>
            </div>

            {/* Acciones: siempre visibles, también con la vista previa abierta */}
            <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/10 px-6 py-5 sm:px-8">
              <Link href={c.href} className="inline-flex h-12 items-center gap-2 rounded-[4px] px-6 font-semibold transition-transform active:scale-[0.98]" style={{ background: dark ? c.colors.accent : "#FFFFFF", color: c.colors.primary }}>
                Entrar a {c.shortName} <ArrowUpRight aria-hidden className="h-4 w-4" />
              </Link>
              <a href={whatsappUrl(`Hola ${c.shortName}, los contacto desde el portal de MAXAR Holding Group.`, c.contact.whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-[4px] px-4 text-sm font-semibold text-white/85 hover:bg-white/10">
                <MessageCircle aria-hidden className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
