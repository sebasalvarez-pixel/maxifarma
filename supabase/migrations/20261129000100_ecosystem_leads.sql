-- ════════════════════════════════════════════════════════════════════
-- Ecosistema MAXAR: las solicitudes indican a qué empresa van dirigidas y
-- guardan detalles estructurados (p. ej. líneas, referencias, cantidades y
-- fecha requerida de una cotización de D&M). Sin datos clínicos.
-- ════════════════════════════════════════════════════════════════════

alter table public.contact_requests
  add column brand text not null default 'maxifarma' check (brand in ('maxar', 'maxifarma', 'dym')),
  add column details jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object' and pg_column_size(details) < 20000);

create index contact_requests_brand_idx on public.contact_requests (brand, status, created_at desc);

-- La notificación indica la empresa destinataria.
create or replace function public.on_contact_request() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform public.notify_permission(
    'solicitudes.gestionar',
    'Nueva solicitud ' || upper(case new.brand when 'dym' then 'D&M' else new.brand end) || ': ' || new.type,
    coalesce(new.organization, new.name),
    '/admin/solicitudes'
  );
  return new;
end $$;
