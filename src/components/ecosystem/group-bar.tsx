import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { companies, holding, type CompanySlug } from "@/config/group";
import { cn } from "@/lib/utils";
import { TextSizeControl } from "./text-size";

/**
 * Barra discreta del grupo para las páginas de cada empresa: referencia a
 * MAXAR, regreso al portal y selector de empresas (sin JavaScript: <details>).
 */
export function GroupBar({ current, tone = "light" }: { current: CompanySlug; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className={cn("relative z-[55] border-b text-[0.8125rem]", dark ? "border-white/10 bg-[#071f2d] text-white/75" : "border-line bg-[#f2f4f7] text-ink/70")}>
      <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-between gap-3 whitespace-nowrap px-4 sm:px-6 lg:px-8">
        <Link href="/" className={cn("inline-flex items-center gap-2 font-medium transition-colors", dark ? "hover:text-white" : "hover:text-ink")}>
          <Image src={dark ? "/brands/maxar/logo-blanco.png" : "/brands/maxar/logo-color.png"} alt="" width={1200} height={373} className="h-4 w-auto" />
          <span className="hidden sm:inline">Una empresa de {holding.name}</span>
          <span className="sr-only sm:hidden">Grupo MAXAR</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
        <TextSizeControl tone={tone} />
        <details className="group relative">
          <summary className={cn("flex cursor-pointer list-none items-center gap-1.5 rounded px-2 py-1 font-semibold [&::-webkit-details-marker]:hidden", dark ? "hover:bg-white/10 hover:text-white" : "hover:bg-black/5 hover:text-ink")}>
            <span className="hidden sm:inline">Empresas del grupo</span><span className="sm:hidden">Empresas</span> <ChevronDown aria-hidden className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
          </summary>
          <div className="absolute right-0 top-full z-50 mt-1 w-72 overflow-hidden rounded-lg border border-black/10 bg-white text-ink shadow-[0_18px_40px_-20px_rgb(0_0_0/0.45)]">
            <Link href="/" className="block border-b border-black/5 px-4 py-3 hover:bg-black/[0.03]">
              <span className="block text-sm font-semibold">{holding.name}</span>
              <span className="block text-xs text-ink/60">Portal corporativo</span>
            </Link>
            {companies.map((c) => (
              <Link
                key={c.slug}
                href={c.href}
                aria-current={c.slug === current ? "page" : undefined}
                className="flex items-center gap-3 px-4 py-3 hover:bg-black/[0.03] aria-[current=page]:bg-black/[0.04]"
              >
                <span aria-hidden className="h-8 w-1 rounded-full" style={{ background: c.colors.primary }} />
                <span>
                  <span className="block text-sm font-semibold">{c.shortName}</span>
                  <span className="block text-xs text-ink/60">{c.lines.slice(0, 3).join(" · ")}</span>
                </span>
              </Link>
            ))}
          </div>
        </details>
        </div>
      </div>
    </div>
  );
}
