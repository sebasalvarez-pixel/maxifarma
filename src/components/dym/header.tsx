"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { dymNav } from "@/config/dym";


const active = (p: string, h: string) => (h === "/dym" ? p === "/dym" : p.startsWith(h));

function HeaderView({ pathname }: { pathname: string }) {
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);

  return (
    <header className="on-dark sticky top-0 z-50 bg-dym-petrol text-white shadow-[0_1px_0_rgb(255_255_255/0.08)]">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/dym" aria-label="D&M Dotaciones Médicas y Suministros — Inicio" className="shrink-0">
          {/* Logo original del brochure (versión para fondo oscuro). */}
          <Image src="/brands/dym/logo-blanco.png" alt="D&M Dotaciones Médicas y Suministros S.A.S." width={640} height={240} priority className="h-11 w-auto sm:h-12" />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {dymNav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active(pathname, n.href) ? "page" : undefined}
                  className="relative block px-3.5 py-2 font-[family-name:var(--font-display-dym)] text-[1.05rem] font-semibold uppercase tracking-wide text-white/80 transition-colors hover:text-white aria-[current=page]:text-white"
                >
                  {n.label}
                  <span aria-hidden className={cn("absolute inset-x-3.5 -bottom-0.5 h-[3px] bg-dym-lime transition-transform duration-300", active(pathname, n.href) ? "scale-x-100" : "scale-x-0")} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/dym/contacto#cotizacion"
            className="hidden h-10 items-center rounded-[3px] bg-dym-lime px-5 font-[family-name:var(--font-display-dym)] text-base font-bold uppercase tracking-wide text-dym-petrol transition-colors hover:bg-[#9fcb52] sm:inline-flex"
          >
            Solicitar cotización
          </Link>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="dym-mobile"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="rounded p-2.5 hover:bg-white/10 lg:hidden"
          >
            {open ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <nav id="dym-mobile" aria-label="Principal (móvil)" hidden={!open} className="border-t border-white/10 bg-dym-petrol-3 px-4 pb-6 lg:hidden">
        <ul>
          {dymNav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={active(pathname, n.href) ? "page" : undefined} className="block border-b border-white/10 py-4 font-[family-name:var(--font-display-dym)] text-xl font-semibold uppercase tracking-wide aria-[current=page]:text-dym-lime">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/dym/contacto#cotizacion" className="mt-5 flex h-12 items-center justify-center rounded-[3px] bg-dym-lime font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase text-dym-petrol">
          Solicitar cotización
        </Link>
      </nav>
    </header>
  );
}

function WithPath() {
  return <HeaderView pathname={usePathname()} />;
}

export function DymHeader() {
  return (
    <Suspense fallback={<HeaderView pathname="" />}>
      <WithPath />
    </Suspense>
  );
}
