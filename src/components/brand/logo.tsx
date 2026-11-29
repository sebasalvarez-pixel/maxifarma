import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Logotipo ORIGINAL de MAXIFARMA (vectorizado del brochure). No se redibuja ni
 * recolorea: el archivo solo tiene el margen transparente recortado
 * (viewBox 8 13 166 158) para que se lea mejor en la cabecera.
 * Proporción 166:158.
 */
export function Logo({ className, priority, linked = true }: { className?: string; priority?: boolean; linked?: boolean }) {
  const img = (
    <Image
      src="/branding/maxifarma-logo.svg"
      alt="MAXIFARMA INC SAS"
      width={166}
      height={158}
      priority={priority}
      unoptimized
      className={cn("h-14 w-auto", className)}
    />
  );
  if (!linked) return img;
  return (
    <Link href="/maxifarma" aria-label="MAXIFARMA INC SAS — Inicio" className="inline-flex shrink-0 rounded-lg">
      {img}
    </Link>
  );
}

/** Isotipo original (cruz con trazo ECG). Decorativo salvo que se pase `label`. */
export function Isotype({ className, label }: { className?: string; label?: string }) {
  return (
    <Image
      src="/branding/maxifarma-isotipo.svg"
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={125}
      height={100}
      unoptimized
      className={cn("h-10 w-auto", className)}
    />
  );
}
