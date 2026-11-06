-- ════════════════════════════════════════════════════════════════════
-- MAXIFARMA · Núcleo: perfiles, roles, permisos, auditoría, configuración,
-- organizaciones, consentimientos, solicitudes y notificaciones.
-- Principios: RLS en TODAS las tablas, funciones SECURITY DEFINER con
-- search_path vacío, auditoría inmutable, mínimos privilegios.
-- ════════════════════════════════════════════════════════════════════

create type public.app_role as enum (
  'superadmin', 'administrador', 'regente_farmaceutico', 'comercial', 'inventario_logistica',
  'marketing', 'finanzas', 'soporte', 'comprador_b2b', 'cliente'
);

create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- ─── Perfiles ──────────────────────────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '' check (char_length(full_name) <= 120),
  phone text check (char_length(phone) <= 30),
  status text not null default 'activo' check (status in ('activo', 'suspendido')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();

-- ─── Roles y permisos ──────────────────────────────────────────────
create table public.permissions (
  key text primary key check (key ~ '^[a-z_]+\.[a-z_]+$'),
  description text not null
);

create table public.role_permissions (
  role public.app_role not null,
  permission text not null references public.permissions (key) on delete cascade,
  primary key (role, permission)
);

create table public.role_assignments (
  user_id uuid not null references public.profiles (id) on delete cascade,
  role public.app_role not null,
  granted_by uuid references public.profiles (id) on delete set null,
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);
create index role_assignments_role_idx on public.role_assignments (role);

-- Funciones de autorización usadas por las políticas RLS.
create or replace function public.has_permission(p text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.role_assignments ra
    join public.role_permissions rp on rp.role = ra.role
    join public.profiles pr on pr.id = ra.user_id and pr.status = 'activo'
    where ra.user_id = auth.uid() and rp.permission = p
  );
$$;

create or replace function public.has_role(r public.app_role) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.role_assignments where user_id = auth.uid() and role = r);
$$;

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.role_assignments
    where user_id = auth.uid() and role not in ('comprador_b2b', 'cliente')
  );
$$;

-- No se puede quitar el último superadministrador.
create or replace function public.protect_last_superadmin() returns trigger
language plpgsql set search_path = '' as $$
begin
  if old.role = 'superadmin'
     and (select count(*) from public.role_assignments where role = 'superadmin') <= 1 then
    raise exception 'No se puede retirar el último superadministrador' using errcode = 'P0001';
  end if;
  return old;
end $$;
create trigger role_assignments_protect before delete on public.role_assignments
  for each row execute function public.protect_last_superadmin();

-- ─── Auditoría (inmutable) ─────────────────────────────────────────
create table public.audit_logs (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor_id uuid,
  action text not null,
  entity text not null,
  entity_id text,
  before jsonb,
  after jsonb
);
create index audit_logs_at_idx on public.audit_logs (at desc);
create index audit_logs_entity_idx on public.audit_logs (entity, entity_id);

create or replace function public.audit_row() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  rec jsonb := to_jsonb(coalesce(new, old));
begin
  insert into public.audit_logs (actor_id, action, entity, entity_id, before, after)
  values (
    auth.uid(),
    lower(tg_op),
    tg_table_name,
    coalesce(rec ->> 'id', rec ->> 'key', rec ->> 'user_id'),
    case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) end,
    case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) end
  );
  return coalesce(new, old);
end $$;

create or replace function public.audit_immutable() returns trigger
language plpgsql set search_path = '' as $$
begin
  raise exception 'El registro de auditoría es inmutable' using errcode = 'P0001';
end $$;
create trigger audit_logs_no_update before update or delete on public.audit_logs
  for each row execute function public.audit_immutable();

create trigger role_assignments_audit after insert or update or delete on public.role_assignments
  for each row execute function public.audit_row();
create trigger profiles_audit after update on public.profiles
  for each row execute function public.audit_row();

-- ─── Configuración editable (datos corporativos, enlaces, etc.) ────
create table public.settings (
  key text primary key check (key ~ '^[a-z_.]+$'),
  value jsonb not null,
  is_public boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles (id) on delete set null
);
create trigger settings_touch before update on public.settings for each row execute function public.touch_updated_at();
create trigger settings_audit after insert or update or delete on public.settings
  for each row execute function public.audit_row();

-- ─── Organizaciones (clientes institucionales) ─────────────────────
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  legal_name text not null check (char_length(legal_name) between 2 and 160),
  nit text not null unique check (nit ~ '^\d{8,10}(-?\d)?$'),
  city text check (char_length(city) <= 80),
  address text check (char_length(address) <= 200),
  phone text check (char_length(phone) <= 30),
  email text check (char_length(email) <= 160),
  status text not null default 'pendiente' check (status in ('pendiente', 'aprobada', 'rechazada', 'suspendida')),
  advisor_id uuid references public.profiles (id) on delete set null,
  commercial_terms text check (char_length(commercial_terms) <= 2000),
  review_notes text check (char_length(review_notes) <= 2000),
  reviewed_by uuid references public.profiles (id) on delete set null,
  reviewed_at timestamptz,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index organizations_status_idx on public.organizations (status);
create trigger organizations_touch before update on public.organizations for each row execute function public.touch_updated_at();
create trigger organizations_audit after insert or update or delete on public.organizations
  for each row execute function public.audit_row();

create table public.organization_members (
  organization_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  member_role text not null default 'comprador' check (member_role in ('administrador', 'comprador')),
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);

create or replace function public.is_org_member(org uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.organization_members where organization_id = org and user_id = auth.uid());
$$;

-- Al aprobar una organización, sus miembros reciben el rol comprador_b2b.
create or replace function public.on_organization_approved() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'aprobada' and old.status is distinct from 'aprobada' then
    insert into public.role_assignments (user_id, role, granted_by)
    select m.user_id, 'comprador_b2b', auth.uid() from public.organization_members m where m.organization_id = new.id
    on conflict do nothing;
  end if;
  return new;
end $$;
create trigger organizations_approved after update on public.organizations
  for each row execute function public.on_organization_approved();

-- ─── Datos de clientes ─────────────────────────────────────────────
create table public.customer_addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  label text not null default 'Principal' check (char_length(label) <= 40),
  recipient text not null check (char_length(recipient) <= 120),
  line1 text not null check (char_length(line1) <= 200),
  line2 text check (char_length(line2) <= 200),
  city text not null check (char_length(city) <= 80),
  region text not null check (char_length(region) <= 80),
  phone text check (char_length(phone) <= 30),
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index customer_addresses_user_idx on public.customer_addresses (user_id);

-- Consentimientos (Ley 1581 de 2012): historial, nunca se sobrescribe.
create table public.customer_consents (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  purpose text not null check (purpose in ('tratamiento_datos', 'comunicaciones_comerciales', 'boletin')),
  granted boolean not null,
  policy_version text not null default '2026-11',
  created_at timestamptz not null default now()
);
create index customer_consents_user_idx on public.customer_consents (user_id, purpose, created_at desc);

-- ─── Solicitudes de contacto / cotización ──────────────────────────
create table public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('contacto', 'cotizacion', 'catalogo', 'registro')),
  name text not null check (char_length(name) between 3 and 120),
  email text not null check (char_length(email) <= 160),
  phone text check (char_length(phone) <= 30),
  organization text check (char_length(organization) <= 160),
  nit text check (char_length(nit) <= 20),
  city text check (char_length(city) <= 80),
  message text not null check (char_length(message) between 10 and 3000),
  status text not null default 'nuevo' check (status in ('nuevo', 'en_gestion', 'cerrado')),
  assigned_to uuid references public.profiles (id) on delete set null,
  internal_notes text check (char_length(internal_notes) <= 3000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index contact_requests_status_idx on public.contact_requests (status, created_at desc);
create trigger contact_requests_touch before update on public.contact_requests for each row execute function public.touch_updated_at();
create trigger contact_requests_audit after update or delete on public.contact_requests
  for each row execute function public.audit_row();

-- ─── Notificaciones internas ───────────────────────────────────────
create table public.notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  body text,
  link text check (link like '/%'),
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index notifications_user_idx on public.notifications (user_id, read_at, created_at desc);

-- Notifica a quienes tienen el permiso indicado.
create or replace function public.notify_permission(p text, t text, b text, l text) returns void
language sql security definer set search_path = '' as $$
  insert into public.notifications (user_id, title, body, link)
  select distinct ra.user_id, t, b, l
  from public.role_assignments ra
  join public.role_permissions rp on rp.role = ra.role
  where rp.permission = p;
$$;

create or replace function public.on_contact_request() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform public.notify_permission('solicitudes.gestionar', 'Nueva solicitud: ' || new.type, new.name, '/admin/solicitudes');
  return new;
end $$;
create trigger contact_requests_notify after insert on public.contact_requests
  for each row execute function public.on_contact_request();

create or replace function public.on_organization_created() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform public.notify_permission('instituciones.gestionar', 'Institución por validar', new.legal_name, '/admin/instituciones');
  return new;
end $$;
create trigger organizations_notify after insert on public.organizations
  for each row execute function public.on_organization_created();

-- ─── Alta de usuarios: perfil + rol cliente + consentimientos ──────
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(left(new.raw_user_meta_data ->> 'full_name', 120), ''));
  insert into public.role_assignments (user_id, role) values (new.id, 'cliente');
  if (new.raw_user_meta_data ->> 'consent_data') = 'true' then
    insert into public.customer_consents (user_id, purpose, granted) values (new.id, 'tratamiento_datos', true);
  end if;
  if (new.raw_user_meta_data ->> 'consent_marketing') = 'true' then
    insert into public.customer_consents (user_id, purpose, granted) values (new.id, 'comunicaciones_comerciales', true);
  end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Arranque: convierte en superadmin a un usuario SOLO si aún no existe ninguno.
-- Ejecutar una vez desde el SQL editor de Supabase: select public.bootstrap_superadmin('correo@dominio');
create or replace function public.bootstrap_superadmin(user_email text) returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid;
begin
  if exists (select 1 from public.role_assignments where role = 'superadmin') then
    raise exception 'Ya existe un superadministrador';
  end if;
  select id into uid from public.profiles where lower(email) = lower(user_email);
  if uid is null then raise exception 'Usuario no encontrado'; end if;
  insert into public.role_assignments (user_id, role) values (uid, 'superadmin');
  return 'ok';
end $$;
revoke execute on function public.bootstrap_superadmin(text) from public, anon, authenticated;

-- ════════════════════════════ RLS ════════════════════════════
alter table public.profiles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.role_assignments enable row level security;
alter table public.audit_logs enable row level security;
alter table public.settings enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.customer_addresses enable row level security;
alter table public.customer_consents enable row level security;
alter table public.contact_requests enable row level security;
alter table public.notifications enable row level security;

-- profiles
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.has_permission('usuarios.ver'));
create policy profiles_update_self on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid() and status = 'activo');
create policy profiles_update_admin on public.profiles for update to authenticated
  using (public.has_permission('usuarios.gestionar')) with check (public.has_permission('usuarios.gestionar'));

-- catálogo de permisos: lectura para personal
create policy permissions_select on public.permissions for select to authenticated using (public.is_staff());
create policy role_permissions_select on public.role_permissions for select to authenticated using (public.is_staff());

-- asignación de roles
create policy role_assignments_select on public.role_assignments for select to authenticated
  using (user_id = auth.uid() or public.has_permission('usuarios.ver'));
create policy role_assignments_insert on public.role_assignments for insert to authenticated
  with check (public.has_permission('usuarios.gestionar') and granted_by = auth.uid());
create policy role_assignments_delete on public.role_assignments for delete to authenticated
  using (public.has_permission('usuarios.gestionar'));

-- auditoría: solo lectura con permiso; inserciones únicamente por triggers
create policy audit_select on public.audit_logs for select to authenticated using (public.has_permission('auditoria.ver'));

-- configuración
create policy settings_select on public.settings for select to anon, authenticated
  using (is_public or public.has_permission('configuracion.gestionar'));
create policy settings_write on public.settings for all to authenticated
  using (public.has_permission('configuracion.gestionar')) with check (public.has_permission('configuracion.gestionar'));

-- organizaciones
create policy organizations_select on public.organizations for select to authenticated
  using (public.has_permission('instituciones.ver') or public.is_org_member(id) or created_by = auth.uid());
create policy organizations_insert on public.organizations for insert to authenticated
  with check (created_by = auth.uid() and status = 'pendiente' and advisor_id is null and reviewed_by is null);
create policy organizations_update on public.organizations for update to authenticated
  using (public.has_permission('instituciones.gestionar')) with check (public.has_permission('instituciones.gestionar'));

create policy org_members_select on public.organization_members for select to authenticated
  using (user_id = auth.uid() or public.has_permission('instituciones.ver'));
create policy org_members_insert_creator on public.organization_members for insert to authenticated
  with check (
    (user_id = auth.uid() and exists (select 1 from public.organizations o where o.id = organization_id and o.created_by = auth.uid()))
    or public.has_permission('instituciones.gestionar')
  );

-- direcciones y consentimientos: cada usuario lo suyo
create policy addresses_own on public.customer_addresses for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy consents_select on public.customer_consents for select to authenticated using (user_id = auth.uid());
create policy consents_insert on public.customer_consents for insert to authenticated with check (user_id = auth.uid());

-- solicitudes: cualquiera puede crear (estado inicial), solo personal autorizado gestiona
create policy contact_insert on public.contact_requests for insert to anon, authenticated
  with check (status = 'nuevo' and assigned_to is null and internal_notes is null);
create policy contact_select on public.contact_requests for select to authenticated using (public.has_permission('solicitudes.gestionar'));
create policy contact_update on public.contact_requests for update to authenticated
  using (public.has_permission('solicitudes.gestionar')) with check (public.has_permission('solicitudes.gestionar'));

-- notificaciones propias
create policy notifications_own on public.notifications for select to authenticated using (user_id = auth.uid());
create policy notifications_mark on public.notifications for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ═══════════════════ Privilegios explícitos ═══════════════════
grant usage on schema public to anon, authenticated;
grant select on public.settings to anon;
grant insert on public.contact_requests to anon;
grant select, update on public.profiles to authenticated;
grant select on public.permissions, public.role_permissions to authenticated;
grant select, insert, delete on public.role_assignments to authenticated;
grant select on public.audit_logs to authenticated;
grant select, insert, update, delete on public.settings to authenticated;
grant select, insert, update on public.organizations to authenticated;
grant select, insert on public.organization_members to authenticated;
grant select, insert, update, delete on public.customer_addresses to authenticated;
grant select, insert on public.customer_consents to authenticated;
grant select, insert, update on public.contact_requests to authenticated;
grant select, update (read_at) on public.notifications to authenticated;
grant execute on function public.has_permission(text), public.has_role(public.app_role), public.is_staff(), public.is_org_member(uuid) to anon, authenticated;
