import "server-only";
import { withUser, type SessionUser } from "@/server/auth/session";
import type { AppRole } from "@/domain/rbac";

export interface ContactRequestRow {
  id: string; type: string; name: string; email: string; phone: string | null; organization: string | null; nit: string | null;
  city: string | null; message: string; status: "nuevo" | "en_gestion" | "cerrado"; internal_notes: string | null; created_at: string;
  assigned_name: string | null;
  brand: "maxar" | "maxifarma" | "dym";
  details: { lineas?: string[]; referencias?: { reference: string; quantity: number; unit?: string }[]; fechaRequerida?: string; cargo?: string | null };
}
export interface OrganizationRow {
  id: string; legal_name: string; nit: string; city: string | null; email: string | null; phone: string | null; status: string;
  advisor_id: string | null; advisor_name: string | null; commercial_terms: string | null; review_notes: string | null; created_at: string; members: number;
}
export interface UserRow { id: string; email: string; full_name: string; status: string; created_at: string; roles: AppRole[] }
export interface BannerRow {
  id: string; title: string; body: string | null; cta_label: string | null; cta_href: string | null; placement: string; priority: number;
  starts_at: string | null; ends_at: string | null; status: string; updated_at: string;
}
export interface PostRow {
  id: string; brand: string; slug: string; title: string; excerpt: string; body: string; category: string; status: string; seo_title: string | null;
  seo_description: string | null; published_at: string | null; updated_at: string; author_name: string | null; reviewer_name: string | null;
}
export interface AuditRow { id: number; at: string; actor_name: string | null; action: string; entity: string; entity_id: string | null; before: unknown; after: unknown }
export interface NotificationRow { id: number; title: string; body: string | null; link: string | null; read_at: string | null; created_at: string }

export const dashboardCounts = (u: SessionUser) =>
  withUser(u, async (tx) => {
    const [r] = await tx.query<Record<string, number>>(`
      select
        (select count(*)::int from public.contact_requests where status = 'nuevo') as solicitudes_nuevas,
        (select count(*)::int from public.contact_requests where status = 'en_gestion') as solicitudes_gestion,
        (select count(*)::int from public.organizations where status = 'pendiente') as instituciones_pendientes,
        (select count(*)::int from public.organizations where status = 'aprobada') as instituciones_aprobadas,
        (select count(*)::int from public.profiles) as usuarios,
        (select count(*)::int from public.blog_posts where status = 'en_revision') as articulos_revision,
        (select count(*)::int from public.blog_posts where status = 'publicado') as articulos_publicados`);
    // Con RLS, cada conteo refleja solo lo que el rol puede ver.
    return r;
  });

export const listContactRequests = (u: SessionUser, status?: string, brand?: string, type?: string) =>
  withUser(u, (tx) =>
    tx.query<ContactRequestRow>(
      `select c.*, p.full_name as assigned_name from public.contact_requests c
       left join public.profiles p on p.id = c.assigned_to
       where ($1::text is null or c.status = $1) and ($2::text is null or c.brand = $2) and ($3::text is null or c.type = $3) order by c.created_at desc limit 200`,
      [status ?? null, brand ?? null, type ?? null],
    ),
  );

export const listOrganizations = (u: SessionUser, status?: string) =>
  withUser(u, (tx) =>
    tx.query<OrganizationRow>(
      `select o.*, p.full_name as advisor_name, (select count(*)::int from public.organization_members m where m.organization_id = o.id) as members
       from public.organizations o left join public.profiles p on p.id = o.advisor_id
       where ($1::text is null or o.status = $1) order by o.created_at desc limit 200`,
      [status ?? null],
    ),
  );

export const listUsers = (u: SessionUser, q?: string) =>
  withUser(u, (tx) =>
    tx.query<UserRow>(
      `select p.id, p.email, p.full_name, p.status, p.created_at,
              coalesce(array_agg(ra.role::text order by ra.role) filter (where ra.role is not null), '{}'::text[]) as roles
       from public.profiles p left join public.role_assignments ra on ra.user_id = p.id
       where ($1::text is null or p.email ilike '%' || $1 || '%' or p.full_name ilike '%' || $1 || '%')
       group by p.id order by p.created_at desc limit 200`,
      [q || null],
    ),
  );

export const listStaff = (u: SessionUser) =>
  withUser(u, (tx) =>
    tx.query<{ id: string; full_name: string }>(
      `select distinct p.id, p.full_name from public.profiles p join public.role_assignments ra on ra.user_id = p.id
       where ra.role in ('superadmin','administrador','comercial') order by p.full_name`,
    ),
  );

export const listBanners = (u: SessionUser) =>
  withUser(u, (tx) => tx.query<BannerRow>("select * from public.cms_banners order by status, priority desc, updated_at desc"));
export const getBanner = (u: SessionUser, id: string) =>
  withUser(u, async (tx) => (await tx.query<BannerRow>("select * from public.cms_banners where id = $1", [id]))[0] ?? null);

export const listPosts = (u: SessionUser) =>
  withUser(u, (tx) =>
    tx.query<PostRow>(
      `select b.*, a.full_name as author_name, r.full_name as reviewer_name from public.blog_posts b
       left join public.profiles a on a.id = b.author_id left join public.profiles r on r.id = b.reviewed_by
       order by b.updated_at desc`,
    ),
  );
export const getPost = (u: SessionUser, id: string) =>
  withUser(u, async (tx) => (await tx.query<PostRow>("select b.*, null as author_name, null as reviewer_name from public.blog_posts b where id = $1", [id]))[0] ?? null);

export const getSettingsRows = (u: SessionUser) =>
  withUser(u, (tx) => tx.query<{ key: string; value: unknown; updated_at: string }>("select key, value, updated_at from public.settings"));

export const listAudit = (u: SessionUser, opts: { entity?: string; page?: number }) =>
  withUser(u, async (tx) => {
    const page = Math.max(1, opts.page ?? 1);
    const rows = await tx.query<AuditRow>(
      `select l.id, l.at, p.full_name as actor_name, l.action, l.entity, l.entity_id, l.before, l.after
       from public.audit_logs l left join public.profiles p on p.id = l.actor_id
       where ($1::text is null or l.entity = $1) order by l.at desc, l.id desc limit 51 offset $2`,
      [opts.entity ?? null, (page - 1) * 50],
    );
    return { rows: rows.slice(0, 50), page, hasNext: rows.length > 50 };
  });

export const listNotifications = (u: SessionUser) =>
  withUser(u, (tx) => tx.query<NotificationRow>("select id, title, body, link, read_at, created_at from public.notifications order by created_at desc limit 15"));
