"use client";

import { useEffect, useRef } from "react";

/** Marca de inicio del formulario (antispam por tiempo mínimo). */
export function useStartedAt(dep: unknown) {
  const input = useRef<HTMLInputElement>(null);
  const t0 = useRef(0);
  useEffect(() => {
    if (!t0.current) t0.current = Date.now();
    if (input.current) input.current.value = String(t0.current);
  }, [dep]);
  return input;
}

export function AntiSpamFields({ startedRef }: { startedRef: React.RefObject<HTMLInputElement | null> }) {
  return (
    <>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          No llenar este campo
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
    </>
  );
}
