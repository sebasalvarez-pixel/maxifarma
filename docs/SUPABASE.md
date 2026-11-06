# Conectar Supabase

La plataforma usa Supabase (Postgres + Auth + RLS). Mientras no esté conectado, `npm run dev`
funciona con una base de datos local (PGlite, en `.data/pglite`) y usuarios de demostración.

## 1. Crear el proyecto
1. En https://supabase.com crea un proyecto (región recomendada: São Paulo, la más cercana a Colombia).
2. Guarda la contraseña de la base de datos en un lugar seguro.

## 2. Aplicar migraciones
Con la CLI de Supabase (requiere Node; Docker solo si quieres un entorno local completo):
```bash
npx supabase login
npx supabase link --project-ref TU_REFERENCIA
npx supabase db push
```
Esto aplica, en orden, `supabase/migrations/*.sql`. Luego ejecuta `supabase/seed.sql` desde el SQL Editor
(datos corporativos iniciales).

## 3. Variables de entorno
En `.env.local` (desarrollo) y en el hosting (producción):
- `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Settings → API.
- `DATABASE_URL`: Settings → Database → Connection pooling (modo *Transaction*, puerto 6543). **Secreto.**
- `NEXT_PUBLIC_SITE_URL`: dominio público (para enlaces de confirmación de correo).

## 4. Autenticación
- Authentication → URL Configuration: *Site URL* = dominio; *Redirect URLs* = `https://DOMINIO/auth/callback`.
- Authentication → Providers → Email: activar confirmación de correo.
- Authentication → MFA: activar TOTP.
- Configurar SMTP propio (Authentication → SMTP) para que los correos salgan desde el dominio de MAXIFARMA.

## 5. Primer superadministrador
1. Regístrate en `/registro` con el correo del responsable y confirma el correo.
2. En el SQL Editor de Supabase, una sola vez:
   ```sql
   select public.bootstrap_superadmin('correo@maxifarma.com.co');
   ```
   La función solo funciona si aún no existe ningún superadministrador.
3. Ingresa a `/admin`: el sistema pedirá configurar la verificación en dos pasos.
4. Desde **Usuarios y roles**, asigna los roles del equipo (mínimo privilegio).

## Cómo se aplica la seguridad
- Cada consulta del servidor se ejecuta con el rol de Postgres `authenticated` o `anon` y los datos del
  usuario verificado: las **políticas RLS** deciden qué filas puede ver o modificar.
- Además, cada acción del servidor vuelve a verificar el permiso (`requireStaff`).
- La matriz de permisos está en `src/domain/rbac.ts`; tras modificarla ejecuta `npm run db:permissions`
  y crea una migración nueva.
- Las pruebas `tests/db/*.test.ts` validan las políticas en un Postgres real (PGlite).
