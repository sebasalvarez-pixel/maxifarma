"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3, Boxes, Building2, CreditCard, FileText, Inbox, LayoutDashboard, Megaphone, Menu, Newspaper, Package,
  ScrollText, Settings, ShieldCheck, ShoppingBag, TicketPercent, Users, X,
} from "lucide-react";
import { adminNav } from "./nav";
import { cn } from "@/lib/utils";

const icons = { BarChart3, Boxes, Building2, CreditCard, FileText, Inbox, LayoutDashboard, Megaphone, Newspaper, Package, ScrollText, Settings, ShieldCheck, ShoppingBag, TicketPercent, Users };

function NavList({ allowed, onNavigate }: { allowed: string[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  const set = new Set(allowed);
  return (
    <nav aria-label="Panel administrativo" className="space-y-7">
      {adminNav.map((g) => {
        const items = g.items.filter((i) => !i.permission || set.has(i.permission));
        if (items.length === 0) return null;
        return (
          <div key={g.group}>
            <p className="px-3 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-white/45">{g.group}</p>
            <ul className="mt-2 space-y-0.5">
              {items.map((i) => {
                const I = icons[i.icon as keyof typeof icons];
                const active = i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href);
                if (i.phase)
                  return (
                    <li key={i.href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-white/35" title={`Disponible en la fase ${i.phase}`}>
                      <I aria-hidden className="h-[1.125rem] w-[1.125rem]" /> {i.label}
                      <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 text-[0.625rem] font-semibold">Fase {i.phase}</span>
                    </li>
                  );
                return (
                  <li key={i.href}>
                    <Link
                      href={i.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active ? "bg-white text-navy" : "text-white/80 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <I aria-hidden className="h-[1.125rem] w-[1.125rem]" /> {i.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export function AdminSidebar({ allowed }: { allowed: string[] }) {
  return (
    <aside className="on-dark sticky top-0 hidden h-dvh w-64 shrink-0 flex-col overflow-y-auto bg-navy-deep px-3 py-5 lg:flex">
      <Link href="/admin" className="mx-3 mb-8 flex items-center gap-3">
        <span className="rounded-md bg-white p-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/branding/maxifarma-isotipo.svg" alt="" className="h-7 w-auto" />
        </span>
        <span>
          <span className="block text-sm font-bold tracking-wide text-white">MAXIFARMA</span>
          <span className="block text-xs text-white/55">Panel administrativo</span>
        </span>
      </Link>
      <NavList allowed={allowed} />
    </aside>
  );
}

export function AdminMobileNav({ allowed }: { allowed: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="rounded-md p-2 text-navy hover:bg-mist lg:hidden" aria-label="Abrir menú del panel">
        <Menu aria-hidden className="h-6 w-6" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menú del panel">
          <div className="absolute inset-0 bg-navy-deep/50" onClick={() => setOpen(false)} />
          <div className="on-dark absolute inset-y-0 left-0 w-72 overflow-y-auto bg-navy-deep px-3 py-5">
            <button type="button" onClick={() => setOpen(false)} className="mb-6 ml-auto block rounded-md p-2 text-white hover:bg-white/10" aria-label="Cerrar menú">
              <X aria-hidden className="h-6 w-6" />
            </button>
            <NavList allowed={allowed} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
