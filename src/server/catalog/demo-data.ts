import "server-only";
import type { Category, Product } from "@/domain/catalog/types";

/**
 * DEMO — NO COMERCIALIZAR.
 * Productos sintéticos y genéricos (sin marcas, sin medicamentos, sin registros
 * reales) para previsualizar la tienda. Solo se cargan con DEMO_CATALOG=true y
 * nunca en producción (ver repository.ts).
 */
export const demoCategories: Category[] = [
  { slug: "dispositivos-medicos", name: "Dispositivos médicos", icon: "Stethoscope" },
  { slug: "primeros-auxilios", name: "Primeros auxilios", icon: "Bandage" },
  { slug: "cuidado-personal", name: "Cuidado personal", icon: "Sparkles" },
  { slug: "higiene-y-proteccion", name: "Higiene y protección", icon: "ShieldPlus" },
  { slug: "ortopedia", name: "Ortopedia", icon: "Accessibility" },
  { slug: "cuidado-del-bebe", name: "Cuidado del bebé", icon: "Baby" },
];

type Seed = [name: string, category: string, presentation: string, price: number, stock: number];

const seeds: Seed[] = [
  ["Termómetro digital", "dispositivos-medicos", "Unidad", 28900, 40],
  ["Tensiómetro digital de brazo", "dispositivos-medicos", "Unidad con brazalete", 159900, 12],
  ["Oxímetro de pulso", "dispositivos-medicos", "Unidad", 64900, 4],
  ["Glucómetro (kit inicial)", "dispositivos-medicos", "Kit", 89900, 9],
  ["Nebulizador compresor", "dispositivos-medicos", "Unidad", 189900, 0],
  ["Gasas estériles 7,5 x 7,5 cm", "primeros-auxilios", "Caja x 100", 18900, 60],
  ["Venda elástica 4 pulgadas", "primeros-auxilios", "Unidad", 7900, 85],
  ["Esparadrapo de tela", "primeros-auxilios", "Rollo 2,5 cm x 5 m", 6500, 70],
  ["Curitas surtidas", "primeros-auxilios", "Caja x 40", 9900, 3],
  ["Botiquín básico portátil", "primeros-auxilios", "Kit", 74900, 15],
  ["Crema hidratante corporal", "cuidado-personal", "Frasco 400 ml", 24900, 33],
  ["Protector labial", "cuidado-personal", "Barra 4 g", 8900, 50],
  ["Jabón líquido neutro", "cuidado-personal", "Frasco 500 ml", 15900, 41],
  ["Shampoo suave uso diario", "cuidado-personal", "Frasco 400 ml", 19900, 27],
  ["Gel antibacterial", "higiene-y-proteccion", "Frasco 500 ml", 12900, 120],
  ["Tapabocas quirúrgico", "higiene-y-proteccion", "Caja x 50", 21900, 90],
  ["Guantes de nitrilo talla M", "higiene-y-proteccion", "Caja x 100", 32900, 2],
  ["Alcohol antiséptico 70%", "higiene-y-proteccion", "Frasco 700 ml", 11900, 64],
  ["Rodillera elástica", "ortopedia", "Talla única", 34900, 18],
  ["Faja lumbar", "ortopedia", "Talla M", 69900, 7],
  ["Cabestrillo para brazo", "ortopedia", "Talla única", 29900, 11],
  ["Pañitos húmedos para bebé", "cuidado-del-bebe", "Paquete x 80", 10900, 75],
  ["Crema antipañalitis", "cuidado-del-bebe", "Tubo 60 g", 17900, 22],
  ["Termómetro de baño para bebé", "cuidado-del-bebe", "Unidad", 22900, 0],
];

const slugify = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const demoProducts: Product[] = seeds.map(([name, categorySlug, presentation, priceCop, stock], i) => ({
  id: `demo-${String(i + 1).padStart(3, "0")}`,
  slug: slugify(name),
  sku: `DEMO-${String(i + 1).padStart(4, "0")}`,
  name,
  categorySlug,
  laboratory: "Proveedor de demostración",
  presentation,
  description:
    "Producto de demostración para previsualizar la tienda. La descripción real se cargará con la información validada por dirección técnica.",
  priceCop,
  stock,
  regulatoryClass: "VENTA_LIBRE",
  reviewState: "publicado",
  sanitaryRegistration: "DEMO-SIN-REGISTRO",
  storage: "Conservar en lugar fresco y seco.",
  isDemo: true,
}));
