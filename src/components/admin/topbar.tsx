"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell, ExternalLink, LogOut, Search, ShieldCheck, UserCircle2 } from "lucide-react";
import { markNotificationsRead } from "@/server/admin/actions";
import { signOut, signOutEverywhere } from "@/server/auth/actions";
import type { NotificationRow } from "@/server/admin/queries";
import { cn } from "@/lib/utils";

function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && close();
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open, close]);
  return ref;
}

const fmt = new Intl.DateTimeFormat("es-CO", { dateStyle: "short", timeStyle: "short", timeZone: "America/Bogota" });

export function AdminSearch() {
  return (
    <form action="/admin/buscar" method="get" role="search" className="relative hidden w-full max-w-md md:block">
      <label htmlFor="admin-q" className="sr-only">Buscar en el panel</label>
      <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input id="admin-q" name="q" type="search" placeholder="Buscar solicitudes, instituciones, usuarios, artículos…" className="h-10 w-full rounded-lg border border-line bg-ice/70 pl-9 pr-3 text-sm focus:border-navy focus:bg-white focus:outline-none focus:ring-4 focus:ring-navy/10" />
    </form>
  );
}

export function NotificationsMenu({ items }: { items: NotificationRow[] }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const unread = items.filter((n) => !n.read_at).length;
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={`Notificaciones${unread ? `: ${unread} sin leer` : ""}`} className="relative rounded-md p-2 text-navy hover:bg-mist">
        <Bell aria-hidden className="h-5 w-5" />
        {unread > 0 && <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-pulse ring-2 ring-white" />}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-40 mt-2 w-80 overflow-hidden rounded-lg border border-line bg-white shadow-[var(--shadow-lift)]">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-sm font-bold text-navy">Notificaciones</p>
            {unread > 0 && (
              <form action={markNotificationsRead}>
                <button className="text-xs font-semibold text-navy hover:underline">Marcar como leídas</button>
              </form>
            )}
          </div>
          {items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted">Sin notificaciones.</p>
          ) : (
            <ul className="max-h-96 divide-y divide-line overflow-y-auto">
              {items.map((n) => (
                <li key={n.id}>
                  <Link href={n.link ?? "/admin"} onClick={() => setOpen(false)} className={cn("block px-4 py-3 hover:bg-ice", !n.read_at && "bg-ice/60")}>
                    <span className="block text-sm font-semibold text-ink">{n.title}</span>
                    {n.body && <span className="block truncate text-sm text-muted">{n.body}</span>}
                    <span className="mt-0.5 block text-xs text-muted">{fmt.format(new Date(n.created_at))}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function ProfileMenu({ name, email, roles }: { name: string; email: string; roles: string[] }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex items-center gap-2 rounded-md py-1.5 pl-2 pr-3 hover:bg-mist">
        <UserCircle2 aria-hidden className="h-7 w-7 text-navy" strokeWidth={1.5} />
        <span className="hidden text-left sm:block">
          <span className="block max-w-40 truncate text-sm font-semibold text-ink">{name || email}</span>
          <span className="block max-w-40 truncate text-xs text-muted">{roles[0]}</span>
        </span>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-40 mt-2 w-64 rounded-lg border border-line bg-white p-2 shadow-[var(--shadow-lift)]">
          <div className="border-b border-line px-3 pb-3 pt-1">
            <p className="truncate text-sm font-semibold text-ink">{name}</p>
            <p className="truncate text-xs text-muted">{email}</p>
            <p className="mt-1 text-xs text-muted">{roles.join(" · ")}</p>
          </div>
          <Link href="/admin/seguridad" className="mt-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-ink hover:bg-ice">
            <ShieldCheck aria-hidden className="h-4 w-4" /> Seguridad de la cuenta
          </Link>
          <Link href="/maxifarma" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-ink hover:bg-ice">
            <ExternalLink aria-hidden className="h-4 w-4" /> Ver sitio público
          </Link>
          <form action={signOut}>
            <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-ink hover:bg-ice">
              <LogOut aria-hidden className="h-4 w-4" /> Cerrar sesión
            </button>
          </form>
          <form action={signOutEverywhere}>
            <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-danger hover:bg-ice">
              <LogOut aria-hidden className="h-4 w-4" /> Cerrar sesión en todos los dispositivos
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
