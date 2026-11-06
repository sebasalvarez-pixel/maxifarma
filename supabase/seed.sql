-- Configuración pública inicial (datos del brochure, a confirmar). Editable desde /admin/configuracion.
insert into public.settings (key, value, is_public) values
  ('site.contact', '{
    "phones": ["3053979307", "3142061726"],
    "emails": ["direccion@maxifarma.com.co", "grupofarmaceuticogfic@gmail.com"],
    "whatsapp": "573053979307",
    "address": {"street": "Calle 15 #7-94", "neighborhood": "Barrio Quirinal", "city": "Neiva", "region": "Huila"},
    "businessHours": ""
  }', true),
  ('site.social', '{"facebook": "", "instagram": "", "linkedin": "", "youtube": ""}', true),
  ('site.assets', '{"institutionalVideoUrl": "", "catalogPdfUrl": "", "catalogPdfVersion": ""}', true)
on conflict (key) do nothing;
