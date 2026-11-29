import type { Metadata } from "next";
import { Container } from "@/components/ui/layout";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CartView } from "@/components/shop/cart-view";

export const metadata: Metadata = { title: "Carrito", robots: { index: false, follow: false } };

export default function CarritoPage() {
  return (
    <Container className="py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Productos", href: "/maxifarma/catalogo" }, { label: "Carrito" }]} />
      <h1 className="mt-6 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Carrito de compras</h1>
      <CartView />
    </Container>
  );
}
