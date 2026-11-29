import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

/**
 * 1) Refresca la sesión de Supabase (cookies) en cada navegación.
 * 2) Redirección optimista de rutas privadas sin cookie de sesión.
 * La autorización REAL se verifica en servidor (requireStaff/requireUser + RLS).
 */
const PRIVATE = [/^\/admin(\/|$)/, /^\/maxifarma\/mi-cuenta(\/|$)/];

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let hasSession = request.cookies.has("mx-demo-session");

  if (url && key) {
    const supabase = createServerClient(url, key, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    });
    const { data } = await supabase.auth.getClaims();
    hasSession = Boolean(data?.claims?.sub);
  }

  const path = request.nextUrl.pathname;
  if (!hasSession && PRIVATE.some((r) => r.test(path))) {
    const to = new URL("/maxifarma/ingresar", request.url);
    to.searchParams.set("next", path);
    return NextResponse.redirect(to);
  }
  if (PRIVATE.some((r) => r.test(path))) response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|branding|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)"],
};
