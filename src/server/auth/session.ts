import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { asUser, type Claims, type Tx } from "@/server/db";
import { isStaff, permissionsFor, type AppRole, type Permission } from "@/domain/rbac";
import { authMode, staffMfaRequired } from "./config";
import { DEMO_COOKIE, decodeDemoSession } from "./demo";
import { supabaseServer } from "./supabase";

export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  roles: AppRole[];
  permissions: Set<Permission>;
  staff: boolean;
  aal: "aal1" | "aal2";
  mfaEnrolled: boolean;
  demo: boolean;
  claims: Claims;
}

async function loadProfile(claims: Claims & { role: "authenticated" }) {
  return asUser(claims, async (tx) => {
    const [p] = await tx.query<{ email: string; full_name: string; status: string }>(
      "select email, full_name, status from public.profiles where id = auth.uid()",
    );
    const roles = await tx.query<{ role: AppRole }>("select role::text as role from public.role_assignments where user_id = auth.uid()");
    return p && p.status === "activo" ? { ...p, roles: roles.map((r) => r.role) } : null;
  });
}

/** Usuario autenticado y verificado en servidor (memoizado por petición). */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  await connection(); // datos por petición: nunca forman parte del prerenderizado
  const mode = authMode();
  if (mode === "none") return null;

  let id: string | null = null;
  let email = "";
  let aal: "aal1" | "aal2" = "aal1";
  let mfaEnrolled = false;

  if (mode === "demo") {
    id = decodeDemoSession((await cookies()).get(DEMO_COOKIE)?.value);
    aal = "aal2";
    mfaEnrolled = true;
  } else {
    const supabase = await supabaseServer();
    const { data } = await supabase.auth.getUser(); // valida el token con Supabase
    if (data.user) {
      id = data.user.id;
      email = data.user.email ?? "";
      const { data: level } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      aal = level?.currentLevel === "aal2" ? "aal2" : "aal1";
      mfaEnrolled = level?.nextLevel === "aal2";
    }
  }
  if (!id) return null;

  const claims = { role: "authenticated" as const, sub: id, email };
  const profile = await loadProfile(claims).catch(() => null);
  if (!profile) return null;
  return {
    id,
    email: profile.email || email,
    fullName: profile.full_name,
    roles: profile.roles,
    permissions: permissionsFor(profile.roles),
    staff: isStaff(profile.roles),
    aal,
    mfaEnrolled,
    demo: mode === "demo",
    claims,
  };
});

export async function requireUser(next = "/maxifarma/mi-cuenta") {
  const user = await getSessionUser();
  if (!user) redirect(`/maxifarma/ingresar?next=${encodeURIComponent(next)}`);
  return user;
}

/**
 * Exige personal interno con MFA (si aplica) y, opcionalmente, un permiso.
 * Úsese en layouts, páginas y TAMBIÉN en cada Server Action.
 */
export async function requireStaff(permission?: Permission, opts: { allowWithoutMfa?: boolean } = {}) {
  const user = await requireUser("/admin");
  if (!user.staff || !user.permissions.has("panel.acceder")) redirect("/maxifarma/mi-cuenta");
  if (!user.demo && staffMfaRequired() && !opts.allowWithoutMfa) {
    if (!user.mfaEnrolled) redirect("/admin/seguridad?requerido=1");
    if (user.aal !== "aal2") redirect("/maxifarma/ingresar/verificar");
  }
  if (permission && !user.permissions.has(permission)) redirect("/admin/sin-acceso");
  return user;
}

/** Ejecuta consultas con la identidad del usuario actual (RLS). */
export const withUser = <T>(user: SessionUser, fn: (tx: Tx) => Promise<T>) => asUser(user.claims, fn);
