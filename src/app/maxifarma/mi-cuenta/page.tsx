import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LayoutDashboard, LogOut } from "lucide-react";
import { requireUser, withUser } from "@/server/auth/session";
import { signOut } from "@/server/auth/actions";
import { ROLE_LABELS } from "@/domain/rbac";
import { Container } from "@/components/ui/layout";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { AccountForms } from "./account-forms";

export const metadata: Metadata = { title: "Mi cuenta", robots: { index: false, follow: false } };

async function Account() {
  const user = await requireUser("/maxifarma/mi-cuenta");
  const data = await withUser(user, async (tx) => {
    const [profile] = await tx.query<{ full_name: string; phone: string | null; email: string }>("select full_name, phone, email from public.profiles where id = auth.uid()");
    const consents = await tx.query<{ purpose: string; granted: boolean }>(
      "select distinct on (purpose) purpose, granted from public.customer_consents where user_id = auth.uid() order by purpose, created_at desc",
    );
    const orgs = await tx.query<{ legal_name: string; nit: string; status: string }>(
      "select o.legal_name, o.nit, o.status from public.organizations o join public.organization_members m on m.organization_id = o.id where m.user_id = auth.uid()",
    );
    return { profile, consents, orgs };
  });

  return (
    <>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-navy">Mi cuenta</h1>
          <p className="mt-1 text-muted">
            {data.profile.email} · {user.roles.map((r) => ROLE_LABELS[r]).join(", ")}
            {user.demo && " · modo desarrollo"}
          </p>
        </div>
        <div className="flex gap-2">
          {user.staff && (
            <Link href="/admin" className="inline-flex h-10 items-center gap-2 rounded-lg bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-deep">
              <LayoutDashboard aria-hidden className="h-4 w-4" /> Panel administrativo
            </Link>
          )}
          <form action={signOut}>
            <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-navy hover:bg-ice">
              <LogOut aria-hidden className="h-4 w-4" /> Cerrar sesión
            </button>
          </form>
        </div>
      </div>
      <AccountForms
        profile={{ fullName: data.profile.full_name, phone: data.profile.phone ?? "" }}
        consents={Object.fromEntries(data.consents.map((c) => [c.purpose, c.granted]))}
        orgs={data.orgs}
      />
      <section className="mt-10 rounded-lg border border-dashed border-navy/20 bg-white p-6">
        <h2 className="font-bold text-navy">Pedidos y cotizaciones</h2>
        <p className="mt-1 text-sm text-muted">Su historial aparecerá aquí cuando se habiliten los módulos de pedidos y cotizaciones.</p>
      </section>
    </>
  );
}

export default function MiCuentaPage() {
  return (
    <Container className="py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Mi cuenta" }]} />
      <Suspense fallback={<div className="mt-6 h-96 animate-pulse rounded-lg bg-ice" />}>
        <Account />
      </Suspense>
    </Container>
  );
}
