import { solutions, specialties } from "./content";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}
export interface NavItem extends NavLink {
  children?: NavLink[];
}

export const mainNav: NavItem[] = [
  { label: "Nosotros", href: "/nosotros" },
  {
    label: "Soluciones",
    href: "/soluciones",
    children: solutions.map((s) => ({ label: s.title, href: `/soluciones/${s.slug}`, description: s.summary })),
  },
  {
    label: "Especialidades",
    href: "/especialidades",
    children: specialties.map((s) => ({ label: s.title, href: `/especialidades/${s.slug}`, description: s.summary })),
  },
  { label: "Productos", href: "/catalogo" },
  { label: "Instituciones", href: "/instituciones" },
  { label: "Recursos", href: "/recursos" },
  { label: "Contacto", href: "/contacto" },
];

export const legalNav: NavLink[] = [
  { label: "Política de privacidad", href: "/legal/privacidad" },
  { label: "Tratamiento de datos personales", href: "/legal/tratamiento-de-datos" },
  { label: "Términos y condiciones", href: "/legal/terminos" },
  { label: "Política de cookies", href: "/legal/cookies" },
  { label: "PQR", href: "/legal/pqr" },
];
