-- ════════════════════════════════════════════════════════════════════
-- MAXIFARMA · CMS básico: banners y artículos (centro de recursos).
-- Publicar requiere el permiso `contenidos.publicar` (control normativo):
-- marketing redacta, un perfil autorizado aprueba y publica.
-- ════════════════════════════════════════════════════════════════════

create table public.cms_banners (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 120),
  body text check (char_length(body) <= 300),
  cta_label text check (char_length(cta_label) <= 40),
  cta_href text check (cta_href is null or cta_href ~ '^(/|https://)'),
  placement text not null default 'inicio_anuncio' check (placement in ('inicio_anuncio', 'inicio_destacado')),
  priority int not null default 0 check (priority between 0 and 100),
  starts_at timestamptz,
  ends_at timestamptz,
  status text not null default 'borrador' check (status in ('borrador', 'publicado', 'archivado')),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at > starts_at)
);
create index cms_banners_live_idx on public.cms_banners (placement, status, priority desc);

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  title text not null check (char_length(title) between 5 and 160),
  excerpt text not null default '' check (char_length(excerpt) <= 300),
  body text not null default '' check (char_length(body) <= 50000),
  category text not null default 'noticias' check (category in ('noticias', 'innovacion', 'tecnologia', 'compania', 'educacion')),
  status text not null default 'borrador' check (status in ('borrador', 'en_revision', 'publicado', 'archivado')),
  seo_title text check (char_length(seo_title) <= 70),
  seo_description text check (char_length(seo_description) <= 170),
  published_at timestamptz,
  author_id uuid references public.profiles (id) on delete set null,
  reviewed_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index blog_posts_published_idx on public.blog_posts (status, published_at desc);

create trigger cms_banners_touch before update on public.cms_banners for each row execute function public.touch_updated_at();
create trigger blog_posts_touch before update on public.blog_posts for each row execute function public.touch_updated_at();
create trigger cms_banners_audit after insert or update or delete on public.cms_banners for each row execute function public.audit_row();
create trigger blog_posts_audit after insert or update or delete on public.blog_posts for each row execute function public.audit_row();

-- Publicar (banner o artículo) exige permiso de publicación; se registra quién aprobó.
create or replace function public.enforce_publish_permission() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'publicado' and (tg_op = 'INSERT' or old.status is distinct from 'publicado') then
    if not public.has_permission('contenidos.publicar') then
      raise exception 'Se requiere aprobación de un perfil autorizado para publicar' using errcode = '42501';
    end if;
    if tg_table_name = 'blog_posts' then
      new.reviewed_by := auth.uid();
      new.published_at := coalesce(new.published_at, now());
    end if;
  end if;
  return new;
end $$;
create trigger cms_banners_publish before insert or update on public.cms_banners for each row execute function public.enforce_publish_permission();
create trigger blog_posts_publish before insert or update on public.blog_posts for each row execute function public.enforce_publish_permission();

alter table public.cms_banners enable row level security;
alter table public.blog_posts enable row level security;

create policy banners_public on public.cms_banners for select to anon, authenticated
  using (status = 'publicado' and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at > now()));
create policy banners_staff_select on public.cms_banners for select to authenticated using (public.has_permission('contenidos.gestionar'));
create policy banners_staff_write on public.cms_banners for all to authenticated
  using (public.has_permission('contenidos.gestionar')) with check (public.has_permission('contenidos.gestionar'));

create policy posts_public on public.blog_posts for select to anon, authenticated using (status = 'publicado');
create policy posts_staff_select on public.blog_posts for select to authenticated using (public.has_permission('contenidos.gestionar'));
create policy posts_staff_write on public.blog_posts for all to authenticated
  using (public.has_permission('contenidos.gestionar')) with check (public.has_permission('contenidos.gestionar'));

grant select on public.cms_banners, public.blog_posts to anon;
grant select, insert, update, delete on public.cms_banners, public.blog_posts to authenticated;
