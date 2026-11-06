import "server-only";
import { databaseMode } from "@/server/db";

export const supabaseUrl = () => process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = () => process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * - "supabase": Supabase Auth (producción/staging).
 * - "demo": SOLO desarrollo con PGlite; acceso por rol sin contraseña.
 * - "none": falta configuración → el panel muestra cómo configurarlo.
 */
export type AuthMode = "supabase" | "demo" | "none";
export function authMode(): AuthMode {
  if (supabaseUrl() && supabaseKey()) return "supabase";
  if (databaseMode() === "pglite" && process.env.NODE_ENV === "development") return "demo";
  return "none";
}

/** MFA obligatoria para personal interno (desactivable solo explícitamente). */
export const staffMfaRequired = () => process.env.REQUIRE_STAFF_MFA !== "false";
