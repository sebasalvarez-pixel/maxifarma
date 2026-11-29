import type { Metadata } from "next";
import { Suspense } from "react";
import { FlaskConical } from "lucide-react";
import { getSessionUser } from "@/server/auth/session";
import { authMode } from "@/server/auth/config";
import { listNotifications } from "@/server/admin/queries";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { ROLE_LABELS } from "@/domain/rbac";
import { AdminMobileNav, AdminSidebar } from "@/components/admin/sidebar";
import { AdminSearch, NotificationsMenu, ProfileMenu } from "@/components/admin/topbar";
import { SetupRequired } from "@/components/admin/setup-required";

export const metadata: Metadata = { title: { default: "Panel", template: "%s · Panel MAXIFARMA" }, robots: { index: false, follow: false } };
// El panel depende de la sesión: puede bloquear en servidor (no forma parte del shell estático).
export const instant = false;

async function AdminFrame({ children }: { children: React.ReactNode }) {
  await connection(); // el panel siempre se renderiza por petición
  if (authMode() === "none") return <SetupRequired />;
  const user = await getSessionUser();
  if (!user) redirect("/maxifarma/ingresar?next=/admin");
  if (!user.staff) redirect("/maxifarma/mi-cuenta");
  const notifications = await listNotifications(user).catch(() => []);
  const allowed = [...user.permissions];

  return (
    <div className="flex min-h-dvh bg-ice">
      <AdminSidebar allowed={allowed} />
      <div className="flex min-w-0 flex-1 flex-col">
        {user.demo && (
          <p className="flex items-center justify-center gap-2 bg-warning px-4 py-1.5 text-center text-xs font-semibold text-white">
            <FlaskConical aria-hidden className="h-3.5 w-3.5" /> Modo desarrollo: base de datos local y usuarios de demostración. Nada de esto es producción.
          </p>
        )}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-white/95 px-4 backdrop-blur sm:px-6">
          <AdminMobileNav allowed={allowed} />
          <AdminSearch />
          <div className="ml-auto flex items-center gap-1">
            <NotificationsMenu items={notifications} />
            <ProfileMenu name={user.fullName} email={user.email} roles={user.roles.map((r) => ROLE_LABELS[r])} />
          </div>
        </header>
        <main id="contenido" className="flex-1 px-4 py-8 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

function AdminSkeleton() {
  return (
    <div className="flex min-h-dvh bg-ice" aria-busy="true" aria-label="Cargando panel">
      <div className="hidden w-64 bg-navy-deep lg:block" />
      <div className="flex-1">
        <div className="h-16 border-b border-line bg-white" />
        <div className="mx-auto max-w-6xl space-y-4 px-10 py-8">
          <div className="h-8 w-64 animate-pulse rounded bg-mist" />
          <div className="grid gap-4 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-lg bg-white" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  );
}
