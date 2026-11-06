"use client";

import { startTransition, type FormEvent } from "react";

/**
 * React 19 reinicia los formularios con `action` al terminar. Para no borrar lo
 * que el usuario escribió cuando hay errores, enviamos con onSubmit + FormData.
 */
export function keepValuesOnSubmit(formAction: (fd: FormData) => void, confirmText?: string) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (confirmText && !window.confirm(confirmText)) return;
    const fd = new FormData(e.currentTarget);
    startTransition(() => formAction(fd));
  };
}
