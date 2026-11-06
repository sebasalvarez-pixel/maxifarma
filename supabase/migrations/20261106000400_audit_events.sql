-- Eventos de auditoría que no son cambios de filas (p. ej. exportaciones de datos).
create or replace function public.log_event(p_action text, p_entity text, p_detail jsonb default '{}')
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_staff() then
    raise exception 'No autorizado' using errcode = '42501';
  end if;
  insert into public.audit_logs (actor_id, action, entity, after)
  values (auth.uid(), left(p_action, 40), left(p_entity, 60), p_detail);
end $$;
revoke execute on function public.log_event(text, text, jsonb) from public, anon;
grant execute on function public.log_event(text, text, jsonb) to authenticated;
