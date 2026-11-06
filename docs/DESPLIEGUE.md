# Despliegue automático (GitHub + Vercel + Supabase)

Cada cambio que se sube a la rama `main` de GitHub:
1. Ejecuta las pruebas y la compilación (`.github/workflows/ci.yml`).
2. Aplica las migraciones a Supabase si cambiaron (`.github/workflows/supabase-migrations.yml`).
3. Vercel publica la nueva versión automáticamente.

## Vercel (una sola vez)
1. Entrar a https://vercel.com con la cuenta de GitHub → **Add New → Project** → importar el repositorio.
2. Framework: Next.js (se detecta solo). Botón **Deploy**.
3. **Settings → Environment Variables**:

| Variable | Valor en vista previa | Notas |
|---|---|---|
| `APP_ENV` | `staging` | `production` solo al lanzar oficialmente |
| `DEMO_CATALOG` | `true` | Muestra los productos DEMO; quitar al cargar el catálogo real |
| `NEXT_PUBLIC_SITE_URL` | `https://<proyecto>.vercel.app` | Luego, el dominio definitivo |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | Evita que Google indexe la vista previa |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Settings → API | |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API | Clave pública |
| `DATABASE_URL` | Supabase → Connect → *Transaction pooler* | **Secreto** |
| `REQUIRE_STAFF_MFA` | `true` | |

4. Tras cambiar variables: **Deployments → … → Redeploy**.

## Secretos de GitHub para las migraciones
Repositorio → **Settings → Secrets and variables → Actions → New repository secret**:
- `SUPABASE_ACCESS_TOKEN`: https://supabase.com/dashboard/account/tokens
- `SUPABASE_PROJECT_REF`: el identificador del proyecto (está en la URL del panel de Supabase).
- `SUPABASE_DB_PASSWORD`: la contraseña de la base de datos definida al crear el proyecto.

Luego seguir `docs/SUPABASE.md` (autenticación y primer superadministrador).

> Nunca pegar claves en chats ni en el código: solo en Vercel y en los secretos de GitHub.
