import { NextResponse, type NextRequest } from "next/server";
import { supabaseServer } from "@/server/auth/supabase";
import { authMode } from "@/server/auth/config";

/** Intercambia el código de confirmación/recuperación por una sesión. */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const nextParam = url.searchParams.get("next") ?? "/maxifarma/mi-cuenta";
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/maxifarma/mi-cuenta";
  if (code && authMode() === "supabase") {
    const { error } = await (await supabaseServer()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
  }
  return NextResponse.redirect(new URL("/maxifarma/ingresar?error=enlace", url.origin));
}
