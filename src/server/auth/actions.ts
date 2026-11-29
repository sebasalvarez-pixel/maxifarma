"use server";

import { headers, cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { rateLimit } from "@/server/rate-limit";
import { site } from "@/config/site";
import { authMode } from "./config";
import { DEMO_COOKIE, encodeDemoSession } from "./demo";
import { supabaseServer } from "./supabase";
import { getSessionUser } from "./session";

export type FormState = { status: "idle" } | { status: "error"; message: string; fields?: Record<string, string> } | { status: "ok"; message: string };

const ip = async () => (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

/** Solo rutas internas relativas: evita redirecciones abiertas. */
export async function safeNext(next: unknown, fallback = "/maxifarma/mi-cuenta") {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : fallback;
}

const fieldErrors = (e: z.ZodError) => Object.fromEntries(e.issues.map((i) => [String(i.path[0]), i.message]));

const email = z.string().trim().toLowerCase().pipe(z.email("Correo electrónico inválido."));
const password = z.string().min(10, "Mínimo 10 caracteres.").max(72, "Máximo 72 caracteres.");

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = z.object({ email, password: z.string().min(1, "Ingrese su contraseña.") }).safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { status: "error", message: "Revise los datos.", fields: fieldErrors(parsed.error) };
  const rl = rateLimit(`login:${await ip()}:${parsed.data.email}`, 5, 15 * 60 * 1000);
  if (!rl.ok) return { status: "error", message: "Demasiados intentos. Espere 15 minutos e inténtelo de nuevo." };
  if (authMode() !== "supabase") return { status: "error", message: "El inicio de sesión con contraseña requiere configurar Supabase." };

  const supabase = await supabaseServer();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  // Mensaje genérico: no revela si el correo existe.
  if (error) return { status: "error", message: "Correo o contraseña incorrectos, o cuenta sin confirmar." };

  const { data: level } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (level?.nextLevel === "aal2" && level.currentLevel !== "aal2") redirect(`/maxifarma/ingresar/verificar?next=${encodeURIComponent(await safeNext(fd.get("next")))}`);
  redirect(await safeNext(fd.get("next")));
}

export async function signUp(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = z
    .object({
      fullName: z.string().trim().min(3, "Ingrese su nombre completo.").max(120),
      email,
      password,
      consent: z.literal("on", { error: "Debe autorizar el tratamiento de datos." }),
      marketing: z.literal("on").optional(),
    })
    .safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { status: "error", message: "Revise los datos.", fields: fieldErrors(parsed.error) };
  const rl = rateLimit(`signup:${await ip()}`, 5, 60 * 60 * 1000);
  if (!rl.ok) return { status: "error", message: "Demasiados registros desde esta conexión. Intente más tarde." };
  if (authMode() !== "supabase") return { status: "error", message: "El registro estará disponible cuando se configure Supabase." };

  const supabase = await supabaseServer();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${site.url}/auth/callback?next=/mi-cuenta`,
      data: { full_name: parsed.data.fullName, consent_data: "true", consent_marketing: parsed.data.marketing ? "true" : "false" },
    },
  });
  if (error && !/registered/i.test(error.message)) return { status: "error", message: "No fue posible crear la cuenta. Intente de nuevo." };
  // Misma respuesta si el correo ya existe (evita enumeración de usuarios).
  return { status: "ok", message: "Le enviamos un correo para confirmar su cuenta. Revise su bandeja de entrada." };
}

export async function requestPasswordReset(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = z.object({ email }).safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { status: "error", message: "Revise los datos.", fields: fieldErrors(parsed.error) };
  const rl = rateLimit(`reset:${await ip()}`, 3, 60 * 60 * 1000);
  if (!rl.ok) return { status: "error", message: "Demasiadas solicitudes. Intente más tarde." };
  if (authMode() !== "supabase") return { status: "error", message: "La recuperación de contraseña requiere configurar Supabase." };
  const supabase = await supabaseServer();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, { redirectTo: `${site.url}/auth/callback?next=/restablecer-clave` });
  return { status: "ok", message: "Si el correo está registrado, recibirá un enlace para restablecer su contraseña." };
}

export async function updatePassword(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = z
    .object({ password, confirm: z.string() })
    .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Las contraseñas no coinciden." })
    .safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { status: "error", message: "Revise los datos.", fields: fieldErrors(parsed.error) };
  if (authMode() !== "supabase") return { status: "error", message: "Requiere configurar Supabase." };
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { status: "error", message: "El enlace expiró o no es válido. Solicite uno nuevo." };
  return { status: "ok", message: "Contraseña actualizada. Ya puede usar su nueva contraseña." };
}

export async function signOut() {
  if (authMode() === "supabase") await (await supabaseServer()).auth.signOut({ scope: "local" });
  (await cookies()).delete(DEMO_COOKIE);
  redirect("/maxifarma");
}

/** Cierra la sesión en todos los dispositivos (revocación). */
export async function signOutEverywhere() {
  if (authMode() === "supabase") await (await supabaseServer()).auth.signOut({ scope: "global" });
  (await cookies()).delete(DEMO_COOKIE);
  redirect("/maxifarma/ingresar");
}

const DEMO_IDS = new Set([
  "00000000-0000-4000-8000-000000000001",
  "00000000-0000-4000-8000-000000000002",
  "00000000-0000-4000-8000-000000000003",
  "00000000-0000-4000-8000-000000000004",
  "00000000-0000-4000-8000-000000000005",
]);

/** SOLO desarrollo: entra como un usuario demo. */
export async function demoSignIn(fd: FormData) {
  if (authMode() !== "demo") redirect("/maxifarma/ingresar");
  const id = String(fd.get("userId") ?? "");
  if (!DEMO_IDS.has(id)) redirect("/maxifarma/ingresar");
  (await cookies()).set(DEMO_COOKIE, encodeDemoSession(id), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 8 });
  redirect(id.endsWith("5") ? "/maxifarma/mi-cuenta" : "/admin");
}

/* ─────────────── MFA (TOTP) ─────────────── */

export async function startMfaEnrollment(): Promise<{ ok: true; factorId: string; qr: string; secret: string } | { ok: false; message: string }> {
  const user = await getSessionUser();
  if (!user || authMode() !== "supabase") return { ok: false, message: "Requiere sesión con Supabase." };
  const supabase = await supabaseServer();
  // Limpia factores TOTP sin verificar de intentos anteriores.
  const { data: list } = await supabase.auth.mfa.listFactors();
  for (const f of list?.all ?? []) if (f.status === "unverified") await supabase.auth.mfa.unenroll({ factorId: f.id });
  const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `MAXIFARMA ${Date.now()}` });
  if (error || !data) return { ok: false, message: "No fue posible iniciar la configuración." };
  return { ok: true, factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret };
}

export async function verifyMfa(_: FormState, fd: FormData): Promise<FormState> {
  const code = String(fd.get("code") ?? "").replace(/\s/g, "");
  if (!/^\d{6}$/.test(code)) return { status: "error", message: "Ingrese el código de 6 dígitos." };
  const rl = rateLimit(`mfa:${await ip()}`, 8, 15 * 60 * 1000);
  if (!rl.ok) return { status: "error", message: "Demasiados intentos. Espere unos minutos." };
  if (authMode() !== "supabase") return { status: "error", message: "Requiere configurar Supabase." };
  const supabase = await supabaseServer();
  let factorId = String(fd.get("factorId") ?? "");
  if (!factorId) {
    const { data } = await supabase.auth.mfa.listFactors();
    factorId = data?.totp.find((f) => f.status === "verified")?.id ?? "";
  }
  if (!factorId) return { status: "error", message: "No hay un factor configurado." };
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
  if (error) return { status: "error", message: "Código incorrecto o vencido." };
  redirect(await safeNext(fd.get("next"), "/admin"));
}
