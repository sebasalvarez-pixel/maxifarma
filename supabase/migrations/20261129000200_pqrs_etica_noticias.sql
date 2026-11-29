-- ════════════════════════════════════════════════════════════════════
-- PQRS, línea ética (confidencial) y noticias por empresa del grupo.
-- ════════════════════════════════════════════════════════════════════

-- Nuevos tipos de solicitud.
alter table public.contact_requests drop constraint contact_requests_type_check;
alter table public.contact_requests add constraint contact_requests_type_check
  check (type in ('contacto', 'cotizacion', 'catalogo', 'registro', 'pqrs', 'etica'));

-- Permiso de la línea ética (por si la migración de permisos ya se aplicó antes).
insert into public.permissions (key, description) values ('etica.gestionar', 'Atender reportes confidenciales de la línea ética')
  on conflict (key) do nothing;
insert into public.role_permissions (role, permission) values ('superadmin', 'etica.gestionar'), ('administrador', 'etica.gestionar')
  on conflict do nothing;

-- Los reportes éticos solo los ve quien tiene etica.gestionar.
drop policy contact_select on public.contact_requests;
drop policy contact_update on public.contact_requests;
create policy contact_select on public.contact_requests for select to authenticated
  using (
    (type <> 'etica' and public.has_permission('solicitudes.gestionar'))
    or (type = 'etica' and public.has_permission('etica.gestionar'))
  );
create policy contact_update on public.contact_requests for update to authenticated
  using (
    (type <> 'etica' and public.has_permission('solicitudes.gestionar'))
    or (type = 'etica' and public.has_permission('etica.gestionar'))
  )
  with check (
    (type <> 'etica' and public.has_permission('solicitudes.gestionar'))
    or (type = 'etica' and public.has_permission('etica.gestionar'))
  );

-- Notificaciones: los reportes éticos no exponen su contenido.
create or replace function public.on_contact_request() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.type = 'etica' then
    perform public.notify_permission('etica.gestionar', 'Nuevo reporte en la línea ética', null, '/admin/solicitudes?tipo=etica');
  else
    perform public.notify_permission(
      'solicitudes.gestionar',
      'Nueva solicitud ' || upper(case new.brand when 'dym' then 'D&M' else new.brand end) || ': ' || new.type,
      coalesce(new.organization, new.name),
      '/admin/solicitudes'
    );
  end if;
  return new;
end $$;

-- Noticias por empresa y categoría de responsabilidad social.
alter table public.blog_posts
  add column brand text not null default 'maxifarma' check (brand in ('maxar', 'maxifarma', 'dym'));
alter table public.blog_posts drop constraint blog_posts_category_check;
alter table public.blog_posts add constraint blog_posts_category_check
  check (category in ('noticias', 'innovacion', 'tecnologia', 'compania', 'educacion', 'responsabilidad_social'));
create index blog_posts_brand_idx on public.blog_posts (brand, status, published_at desc);
