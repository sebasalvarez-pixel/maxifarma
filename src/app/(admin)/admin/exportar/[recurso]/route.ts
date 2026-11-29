import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser, withUser } from "@/server/auth/session";
import { toCsv } from "@/lib/csv";

/** Exportación CSV con permiso verificado, RLS y registro en auditoría. */
export async function GET(req: NextRequest, ctx: RouteContext<"/admin/exportar/[recurso]">) {
  const { recurso } = await ctx.params;
  const user = await getSessionUser();
  if (!user?.staff) return new NextResponse("No autorizado", { status: 401 });
  const sp = req.nextUrl.searchParams;

  let rows: Record<string, unknown>[];
  if (recurso === "solicitudes" && user.permissions.has("solicitudes.gestionar")) {
    const estado = ["nuevo", "en_gestion", "cerrado"].includes(sp.get("estado") ?? "") ? sp.get("estado") : null;
    rows = await withUser(user, (tx) =>
      tx.query(
        `select created_at as fecha, brand as empresa, type as tipo, status as estado, name as nombre, email as correo, phone as telefono,
                organization as institucion, nit, city as ciudad, message as mensaje
         from public.contact_requests where ($1::text is null or status = $1) order by created_at desc`,
        [estado],
      ),
    );
  } else if (recurso === "auditoria" && user.permissions.has("auditoria.ver")) {
    rows = await withUser(user, (tx) =>
      tx.query(
        `select l.at as fecha, coalesce(p.email, 'sistema') as usuario, l.action as accion, l.entity as entidad, l.entity_id as id
         from public.audit_logs l left join public.profiles p on p.id = l.actor_id
         where ($1::text is null or l.entity = $1) order by l.at desc limit 10000`,
        [sp.get("entidad")],
      ),
    );
  } else {
    return new NextResponse("No autorizado", { status: 403 });
  }

  await withUser(user, (tx) => tx.query("select public.log_event('exportar', 'exportacion', $1::jsonb)", [JSON.stringify({ recurso, filas: rows.length })]));
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="maxifarma-${recurso}-${date}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
