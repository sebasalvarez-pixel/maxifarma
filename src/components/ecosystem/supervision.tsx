import Link from "next/link";
import { supervision } from "@/config/group";
import { mailtoUrl } from "@/lib/links";

/** Bloque informativo de inspección, vigilancia y control + canales PQRS y línea ética. */
export function SupervisionBlock({ brand }: { brand: "maxifarma" | "dym" }) {
  return (
    <div className="grid gap-6 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/60 sm:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="font-semibold uppercase tracking-[0.18em] text-white/80">Inspección, vigilancia y control</p>
        <p className="mt-2">
          <a href={supervision.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-white/85 hover:text-white hover:underline">{supervision.entity}</a>
          {" · "}
          {supervision.phone}
          {" · "}
          <a href={mailtoUrl(supervision.email)} className="break-all hover:text-white hover:underline">{supervision.email}</a>
        </p>
        <p className="mt-1">
          Autoridad sanitaria territorial:{" "}
          <a href={supervision.regional.url} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">{supervision.regional.entity}</a>
        </p>
      </div>
      <div>
        <p className="font-semibold uppercase tracking-[0.18em] text-white/80">Canales de atención</p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <Link href={`/pqrs?empresa=${brand}`} className="font-semibold text-white/85 hover:text-white hover:underline">Radicar PQRS</Link>
          <Link href={`/linea-etica?empresa=${brand}`} className="font-semibold text-white/85 hover:text-white hover:underline">Línea ética</Link>
        </p>
      </div>
    </div>
  );
}
