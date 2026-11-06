import type { Permission } from "@/domain/rbac";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: string;
  permission?: Permission;
  /** Módulos de fases siguientes: se muestran deshabilitados, sin enlaces inertes. */
  phase?: number;
}

export const adminNav: { group: string; items: AdminNavItem[] }[] = [
  {
    group: "General",
    items: [
      { label: "Inicio", href: "/admin", icon: "LayoutDashboard" },
      { label: "Solicitudes", href: "/admin/solicitudes", icon: "Inbox", permission: "solicitudes.gestionar" },
      { label: "Instituciones", href: "/admin/instituciones", icon: "Building2", permission: "instituciones.ver" },
    ],
  },
  {
    group: "Comercial",
    items: [
      { label: "Productos", href: "/admin/productos", icon: "Package", permission: "productos.gestionar", phase: 3 },
      { label: "Inventario", href: "/admin/inventario", icon: "Boxes", permission: "inventario.gestionar", phase: 4 },
      { label: "Pedidos", href: "/admin/pedidos", icon: "ShoppingBag", permission: "pedidos.gestionar", phase: 4 },
      { label: "Cotizaciones", href: "/admin/cotizaciones", icon: "FileText", permission: "pedidos.gestionar", phase: 4 },
      { label: "Pagos", href: "/admin/pagos", icon: "CreditCard", permission: "pagos.ver", phase: 5 },
      { label: "Reportes", href: "/admin/reportes", icon: "BarChart3", permission: "reportes.ver", phase: 6 },
    ],
  },
  {
    group: "Marketing y contenido",
    items: [
      { label: "Banners", href: "/admin/contenidos/banners", icon: "Megaphone", permission: "contenidos.gestionar" },
      { label: "Artículos", href: "/admin/contenidos/articulos", icon: "Newspaper", permission: "contenidos.gestionar" },
      { label: "Campañas y cupones", href: "/admin/marketing", icon: "TicketPercent", permission: "marketing.campanas", phase: 6 },
    ],
  },
  {
    group: "Administración",
    items: [
      { label: "Usuarios y roles", href: "/admin/usuarios", icon: "Users", permission: "usuarios.ver" },
      { label: "Configuración", href: "/admin/configuracion", icon: "Settings", permission: "configuracion.gestionar" },
      { label: "Auditoría", href: "/admin/auditoria", icon: "ScrollText", permission: "auditoria.ver" },
      { label: "Seguridad de mi cuenta", href: "/admin/seguridad", icon: "ShieldCheck" },
    ],
  },
];
