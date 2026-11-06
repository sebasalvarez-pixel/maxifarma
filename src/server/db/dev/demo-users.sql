-- SOLO DESARROLLO: cuentas de demostración para revisar el panel por rol.
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-4000-8000-000000000001', 'superadmin@demo.local', '{"full_name": "Superadministrador (demo)", "consent_data": "true"}'),
  ('00000000-0000-4000-8000-000000000002', 'regente@demo.local', '{"full_name": "Regente farmacéutico (demo)", "consent_data": "true"}'),
  ('00000000-0000-4000-8000-000000000003', 'comercial@demo.local', '{"full_name": "Asesor comercial (demo)", "consent_data": "true"}'),
  ('00000000-0000-4000-8000-000000000004', 'marketing@demo.local', '{"full_name": "Marketing (demo)", "consent_data": "true"}'),
  ('00000000-0000-4000-8000-000000000005', 'cliente@demo.local', '{"full_name": "Cliente (demo)", "consent_data": "true"}')
on conflict do nothing;

insert into public.role_assignments (user_id, role) values
  ('00000000-0000-4000-8000-000000000001', 'superadmin'),
  ('00000000-0000-4000-8000-000000000002', 'regente_farmaceutico'),
  ('00000000-0000-4000-8000-000000000003', 'comercial'),
  ('00000000-0000-4000-8000-000000000004', 'marketing')
on conflict do nothing;
