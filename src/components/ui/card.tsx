import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-7", className)}>
      {children}
    </div>
  );
}

/** Tarjeta enlazada: toda la superficie es clicable y accesible por teclado. */
export function LinkCard({
  href,
  icon,
  title,
  text,
  cta = "Ver más",
  className,
}: {
  href: string;
  icon?: ReactNode;
  title: string;
  text: string;
  cta?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-[var(--shadow-lift)] sm:p-7",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-navy via-navy to-pulse transition-transform duration-500 group-hover:scale-x-100"
      />
      {icon && (
        <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ice text-navy ring-1 ring-line transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
          {icon}
        </span>
      )}
      <h3 className="text-lg font-bold tracking-tight text-navy">{title}</h3>
      <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{text}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
        {cta}
        <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "warning" | "success" | "navy" }) {
  const tones = {
    neutral: "bg-mist text-navy",
    warning: "bg-[#fbf1e3] text-warning",
    success: "bg-[#e5f3ef] text-success",
    navy: "bg-navy text-white",
  };
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", tones[tone])}>{children}</span>;
}

/** Aviso de estado (pendiente de configuración, información regulatoria, etc.). */
export function Notice({
  title,
  children,
  tone = "info",
  icon,
  className,
}: {
  title: string;
  children: ReactNode;
  tone?: "info" | "warning";
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={cn(
        "flex gap-4 rounded-xl border p-5",
        tone === "warning" ? "border-[#ecd6b4] bg-[#fdf8f0]" : "border-line bg-ice",
        className,
      )}
    >
      {icon && <span className={cn("mt-0.5 shrink-0", tone === "warning" ? "text-warning" : "text-navy")}>{icon}</span>}
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <div className="mt-1 text-sm leading-relaxed text-muted">{children}</div>
      </div>
    </div>
  );
}
