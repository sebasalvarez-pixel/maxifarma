"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { companies } from "@/config/group";
import { MaxarWordmark } from "./wordmark";
import { cn } from "@/lib/utils";
import { TextSizeControl } from "@/components/ecosystem/text-size";

const nav = [
  { label: "El grupo", href: "/#grupo" },
  { label: "Empresas", href: "/#empresas" },
  { label: "Nuestra gente", href: "/#gente" },
  { label: "Valores", href: "/#valores" },
  { label: "Noticias", href: "/noticias" },
  { label: "Contacto", href: "/#contacto" },
];

function MaxarHeaderView({ solid }: { solid: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-500", scrolled || open || solid ? "bg-mx-ink/95 shadow-[0_1px_0_rgb(246_243_238/0.08)] backdrop-blur" : "bg-transparent")}>
      <div className="on-dark mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="MAXAR Holding Group — Inicio" className="text-[0.95rem]">
          <MaxarWordmark priority className="h-8 sm:h-9" />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="group relative py-2 text-[0.95rem] font-semibold tracking-wide text-white/80 transition-colors hover:text-white">
                  {n.label}
                  <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-mx-bronze transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <TextSizeControl tone="dark" className="hidden text-white/80 xl:inline-flex" />
          <details className="group relative hidden sm:block">
            <summary className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-md border border-mx-ivory/25 px-4 text-sm font-semibold text-mx-ivory transition-colors hover:border-mx-bronze [&::-webkit-details-marker]:hidden">
              Ir a una empresa
              <span aria-hidden className="text-mx-bronze transition-transform group-open:rotate-180">▾</span>
            </summary>
            <div className="absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-md bg-mx-ivory text-mx-text shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)]">
              {companies.map((c) => (
                <Link key={c.slug} href={c.href} className="flex gap-4 border-b border-mx-stone px-5 py-4 last:border-0 hover:bg-white">
                  <span aria-hidden className="mt-1 h-10 w-1 shrink-0" style={{ background: c.colors.primary }} />
                  <span>
                    <span className="block font-semibold">{c.shortName}</span>
                    <span className="block text-xs leading-snug text-mx-muted">{c.summary.split(",")[0]}.</span>
                  </span>
                </Link>
              ))}
            </div>
          </details>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mx-mobile"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="rounded-md p-2.5 text-mx-ivory hover:bg-white/10 lg:hidden"
          >
            {open ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <div id="mx-mobile" hidden={!open} className="on-dark h-[calc(100dvh-5rem)] overflow-y-auto border-t border-mx-ivory/10 bg-mx-ink px-5 pb-10 lg:hidden">
        <ul className="py-4">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-[family-name:var(--font-display-maxar)] text-2xl font-semibold tracking-tight text-white">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center justify-between text-white/80">
          <span className="text-sm">Tamaño del texto</span>
          <TextSizeControl tone="dark" />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-mx-bronze">Empresas del grupo</p>
        <ul className="mt-3 space-y-2">
          {companies.map((c) => (
            <li key={c.slug}>
              <Link href={c.href} className="flex items-center justify-between rounded-md border border-mx-ivory/15 px-4 py-4 text-mx-ivory">
                <span className="font-semibold">{c.shortName}</span> <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function WithPath() {
  // Fuera del inicio la cabecera es sólida (las páginas internas tienen fondo claro).
  return <MaxarHeaderView solid={usePathname() !== "/"} />;
}

export function MaxarHeader() {
  return (
    <Suspense fallback={<MaxarHeaderView solid />}>
      <WithPath />
    </Suspense>
  );
}
