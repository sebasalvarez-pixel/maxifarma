import Image from "next/image";
import { cn } from "@/lib/utils";

/** Logotipo oficial de MAXAR Holding Group (tomado de maxarholding.com). */
export function MaxarWordmark({ className, tone = "light", priority }: { className?: string; tone?: "light" | "dark"; priority?: boolean }) {
  return (
    <Image
      src={tone === "light" ? "/brands/maxar/logo-blanco.png" : "/brands/maxar/logo-color.png"}
      alt="MAXAR Holding Group"
      width={1200}
      height={373}
      priority={priority}
      className={cn("h-10 w-auto", className)}
    />
  );
}
