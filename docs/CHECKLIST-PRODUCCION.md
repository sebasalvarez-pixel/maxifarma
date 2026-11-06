# Pendientes antes de producción

## Datos que debe confirmar MAXIFARMA
- [ ] Razón social registral exacta y NIT.
- [ ] Teléfonos, correos y dirección (tomados del brochure).
- [ ] Línea que opera WhatsApp.
- [ ] Horarios de atención.
- [ ] URLs de redes sociales.
- [ ] Textos de misión y visión (redactados a partir del brochure).
- [ ] Textos de soluciones y especialidades.
- [ ] Video institucional, catálogo PDF y fotografías autorizadas.

## Legal y sanitario
- [ ] Textos definitivos de privacidad, tratamiento de datos, términos, cookies y PQR (hoy son estructuras base, noindex).
- [ ] Tipo de establecimiento, habilitaciones y responsable técnico.
- [ ] Autorización de venta a distancia antes de `FEATURE_PUBLIC_COMMERCE=true`.
- [ ] Revalidar la vigencia de la Res. 1896/2023, el Decreto 334/2022, el Decreto 780/2016 y la Ley 1581/2012.

## Infraestructura
- [ ] Dominio y hosting contratados (no incluidos en el código).
- [ ] `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING=true`.
- [ ] Proveedor de correo con dominio verificado (`RESEND_API_KEY`, `CONTACT_FROM`).
- [ ] Proyecto Supabase creado, migraciones aplicadas y primer superadministrador (ver docs/SUPABASE.md).
- [ ] SMTP propio en Supabase Auth y MFA activada.
- [ ] Wompi y GA4 (fases siguientes).
