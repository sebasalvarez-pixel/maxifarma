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
  { label: "Nosotros", href: "/maxifarma/nosotros" },
  {
    label: "Soluciones",
    href: "/maxifarma/soluciones",
    children: solutions.map((s) => ({ label: s.title, href: `/maxifarma/soluciones/${s.slug}`, description: s.summary })),
  },
  {
    label: "Especialidades",
    href: "/maxifarma/especialidades",
    children: specialties.map((s) => ({ label: s.title, href: `/maxifarma/especialidades/${s.slug}`, description: s.summary })),
  },
  { label: "Productos", href: "/maxifarma/catalogo" },
  { label: "Instituciones", href: "/maxifarma/instituciones" },
  { label: "Recursos", href: "/maxifarma/recursos" },
  { label: "Contacto", href: "/maxifarma/contacto" },
];

export const legalNav: NavLink[] = [
  { label: "Política de privacidad", href: "/maxifarma/legal/privacidad" },
  { label: "Tratamiento de datos personales", href: "/maxifarma/legal/tratamiento-de-datos" },
  { label: "Términos y condiciones", href: "/maxifarma/legal/terminos" },
  { label: "Política de cookies", href: "/maxifarma/legal/cookies" },
  { label: "PQRS", href: "/pqrs?empresa=maxifarma" },
  { label: "Línea ética", href: "/linea-etica?empresa=maxifarma" },
];
