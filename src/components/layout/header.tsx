"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X, ArrowRight, UserRound, Search, LayoutGrid } from "lucide-react";
import { mainNav, type NavItem } from "@/config/navigation";
import { site, formatPhone } from "@/config/site";
import { telUrl, mailtoUrl } from "@/lib/links";
import { Logo } from "@/components/brand/logo";
import { CartButton } from "@/components/shop/cart-button";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

function DesktopDropdown({ item, pathname, highlight }: { item: NavItem; pathname: string; highlight?: boolean }) {
  // Se guarda la ruta en la que se abrió: al navegar, el menú queda cerrado sin efectos extra.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = useCallback(
    (v: boolean | ((o: boolean) => boolean)) => setOpenOn((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null)),
    [pathname],
  );
  const id = useId();
  const wrap = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Si el menú se abrió por hover, el clic posterior lo mantiene abierto en vez de cerrarlo.
  const openedByHover = useRef(false);

  const cancelClose = () => closeTimer.current && clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        wrap.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  return (
    <li
      ref={wrap}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onMouseLeave={() => {
        openedByHover.current = false;
        scheduleClose();
      }}
      onBlur={(e) => !wrap.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            setOpen(true);
          } else setOpen((o) => !o);
        }}
        className={cn(
          "inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-[0.9375rem] font-semibold transition-colors",
          highlight
            ? "mr-2 gap-2 bg-navy text-white hover:bg-navy-deep"
            : cn(isActive(pathname, item.href) ? "text-navy" : "text-ink/80 hover:text-navy", open && "bg-mist text-navy"),
        )}
      >
        {highlight && <LayoutGrid aria-hidden className="h-4 w-4" />}
        {item.label}
        <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <div
        id={id}
        className={cn(
          highlight ? "absolute left-0 top-full z-50 w-[min(36rem,90vw)] pt-2 transition-all duration-300 ease-out" : "absolute left-1/2 top-full z-50 w-[min(44rem,90vw)] -translate-x-1/2 pt-2 transition-all duration-300 ease-out",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[var(--shadow-lift)]">
          <ul className="grid grid-cols-2 gap-1 p-3">
            {item.children!.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className="block rounded-xl p-4 transition-colors hover:bg-ice focus-visible:bg-ice"
                  aria-current={pathname === c.href ? "page" : undefined}
                >
                  <span className="block font-semibold text-navy">{c.label}</span>
                  {c.description && <span className="mt-1 block text-sm leading-snug text-muted">{c.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-line bg-ice px-7 py-4">
            <span className="text-sm text-muted">{highlight ? "Productos revisados por dirección técnica." : "Información institucional, no promocional."}</span>
            <Link href={item.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline">
              Ver todas <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

function MobileMenu({ open, onClose, pathname, phone }: { open: boolean; onClose: () => void; pathname: string; phone: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn("fixed inset-0 z-[60] lg:hidden", open ? "visible" : "invisible")}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        className={cn("absolute inset-0 bg-navy-deep/40 backdrop-blur-sm transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
        onClick={onClose}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <Logo className="h-12" />
          <button type="button" onClick={onClose} className="rounded-lg p-2.5 text-navy hover:bg-mist" aria-label="Cerrar menú">
            <X aria-hidden className="h-6 w-6" />
          </button>
        </div>
        <nav aria-label="Principal (móvil)" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.href}>
                  <button
                    type="button"
                    aria-expanded={expanded === item.href}
                    onClick={() => setExpanded((e) => (e === item.href ? null : item.href))}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-semibold text-navy hover:bg-ice"
                  >
                    {item.label}
                    <ChevronDown aria-hidden className={cn("h-5 w-5 transition-transform", expanded === item.href && "rotate-180")} />
                  </button>
                  <div className={cn("grid transition-[grid-template-rows] duration-300", expanded === item.href ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <ul className="overflow-hidden pl-3" inert={expanded !== item.href}>
                      <li>
                        <Link href={item.href} className="block rounded-lg px-4 py-2.5 text-[0.9375rem] font-medium text-navy hover:bg-ice">
                          Ver todas
                        </Link>
                      </li>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={pathname === c.href ? "page" : undefined}
                            className="block rounded-lg px-4 py-2.5 text-[0.9375rem] text-muted hover:bg-ice hover:text-navy aria-[current=page]:text-navy aria-[current=page]:font-semibold"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="block rounded-xl px-4 py-3 text-base font-semibold text-ink/85 hover:bg-ice aria-[current=page]:bg-ice aria-[current=page]:text-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="space-y-3 border-t border-line p-5">
          <ButtonLink href="/maxifarma/catalogo" className="w-full">
            Ver productos
          </ButtonLink>
          <ButtonLink href="/maxifarma/cotizar" variant="secondary" className="w-full">
            Cotización institucional
          </ButtonLink>
          <a href={telUrl(phone)} className="flex items-center gap-2 text-sm text-muted hover:text-navy">
            <Phone aria-hidden className="h-4 w-4" /> {formatPhone(phone)}
          </a>
        </div>
      </div>
    </div>
  );
}

export interface HeaderContact {
  phone: string;
  email: string;
  city: string;
  region: string;
}
export interface HeaderCategory {
  slug: string;
  name: string;
}
const defaultContact: HeaderContact = {
  phone: site.contact.phones[0].number,
  email: site.contact.emails[0].address,
  city: site.contact.address.city,
  region: site.contact.address.region,
};

interface HeaderProps {
  contact?: HeaderContact;
  categories?: HeaderCategory[];
}

function HeaderWithPath(props: Required<HeaderProps>) {
  return <HeaderView pathname={usePathname()} {...props} />;
}

/**
 * usePathname es dato de URL: va dentro de Suspense para no bloquear el
 * prerenderizado. El fallback es la misma cabecera sin estado activo.
 */
export function Header({ contact = defaultContact, categories = [] }: HeaderProps) {
  return (
    <Suspense fallback={<HeaderView pathname="" contact={contact} categories={categories} />}>
      <HeaderWithPath contact={contact} categories={categories} />
    </Suspense>
  );
}

/** Buscador principal de productos (GET a /catalogo: funciona sin JavaScript). */
function SearchBar({ id, className }: { id: string; className?: string }) {
  return (
    <form action="/maxifarma/catalogo" method="get" role="search" className={cn("relative flex", className)}>
      <label htmlFor={id} className="sr-only">
        Buscar productos
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder="¿Qué producto buscas?"
        autoComplete="off"
        className="h-12 w-full rounded-l-lg border border-r-0 border-line bg-ice/60 pl-4 pr-3 text-[0.9375rem] text-ink placeholder:text-muted focus:border-navy focus:bg-white focus:outline-none focus:ring-4 focus:ring-navy/10"
      />
      <button type="submit" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-r-lg bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-deep" aria-label="Buscar">
        <Search aria-hidden className="h-5 w-5" />
        <span className="hidden xl:inline">Buscar</span>
      </button>
    </form>
  );
}

function HeaderView({ pathname, contact, categories }: { pathname: string; contact: HeaderContact; categories: HeaderCategory[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenOn, setMobileOpenOn] = useState<string | null>(null);
  const mobileOpen = mobileOpenOn === pathname;
  const closeMobile = useCallback(() => setMobileOpenOn(null), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const categoryMenu: NavItem = {
    label: "Categorías",
    href: "/maxifarma/catalogo",
    children: [
      ...categories.map((c) => ({ label: c.name, href: `/maxifarma/catalogo?categoria=${c.slug}` })),
      { label: "Todos los productos", href: "/maxifarma/catalogo", description: "Ver el catálogo completo" },
    ],
  };

  return (
    <>
      <div className="hidden bg-navy-deep text-white/80 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-8 text-[0.8125rem]">
          <p>Distribución con alcance nacional · Atención institucional desde {contact.city}, {contact.region}</p>
          <div className="flex items-center gap-6">
            <a href={telUrl(contact.phone)} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone aria-hidden className="h-3.5 w-3.5" /> {formatPhone(contact.phone)}
            </a>
            <a href={mailtoUrl(contact.email)} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail aria-hidden className="h-3.5 w-3.5" /> {contact.email}
            </a>
            <Link href="/maxifarma/instituciones" className="font-semibold text-white hover:underline">
              Compras institucionales
            </Link>
          </div>
        </div>
      </div>
      <header className={cn("sticky top-0 z-50 border-b border-line bg-white transition-shadow duration-300", scrolled && "shadow-[0_8px_30px_-18px_rgb(23_32_64/0.35)]")}>
        <div className={cn("mx-auto flex max-w-7xl items-center gap-4 px-4 transition-all duration-300 sm:px-6 lg:gap-8 lg:px-8", scrolled ? "h-16" : "h-[4.5rem] lg:h-20")}>
          <Logo priority className={cn("transition-all duration-300", scrolled ? "h-11" : "h-12 lg:h-14")} />
          <SearchBar id="search-desktop" className="hidden flex-1 md:flex lg:max-w-2xl" />
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link href="/maxifarma/mi-cuenta" className="inline-flex h-10 items-center gap-2 rounded-lg px-2.5 text-navy transition-colors hover:bg-mist">
              <UserRound aria-hidden className="h-[1.35rem] w-[1.35rem]" />
              <span className="hidden text-left leading-tight xl:block">
                <span className="block text-xs text-muted">Hola</span>
                <span className="block text-sm font-semibold">Mi cuenta</span>
              </span>
              <span className="sr-only xl:hidden">Mi cuenta</span>
            </Link>
            <CartButton />
            <button
              type="button"
              onClick={() => setMobileOpenOn(pathname)}
              aria-label="Abrir menú"
              aria-expanded={mobileOpen}
              className="rounded-lg p-2.5 text-navy hover:bg-mist lg:hidden"
            >
              <Menu aria-hidden className="h-6 w-6" />
            </button>
          </div>
        </div>
        <div className="border-t border-line px-4 pb-3 pt-3 md:hidden">
          <SearchBar id="search-mobile" />
        </div>
        <nav aria-label="Principal" className="hidden border-t border-line lg:block">
          <ul className="mx-auto flex h-12 max-w-7xl items-center gap-1 px-8">
            {categories.length > 0 && <DesktopDropdown item={categoryMenu} pathname={pathname} highlight />}
            {mainNav.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.href} item={item} pathname={pathname} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="relative inline-flex rounded-md px-3.5 py-2 text-[0.9375rem] font-semibold text-ink/80 transition-colors hover:text-navy aria-[current=page]:text-navy"
                  >
                    {item.label}
                    {isActive(pathname, item.href) && <span aria-hidden className="absolute inset-x-3.5 -bottom-[0.6rem] h-0.5 rounded-full bg-pulse" />}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      </header>
      <MobileMenu open={mobileOpen} onClose={closeMobile} pathname={pathname} phone={contact.phone} />
    </>
  );
}
