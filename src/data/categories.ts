export interface Category {
  name: string;
  description: string;
  emoji: string;
  color: string;
}

export const categories: Category[] = [
  {
    name: "Lanas",
    description: "Colores para crear proyectos únicos.",
    emoji: "🧶",
    color: "bg-[#E8D5D0]",
  },
  {
    name: "Lanas de Bebé",
    description: "Suavidad para los más pequeños.",
    emoji: "🧸",
    color: "bg-[#F3DFE3]",
  },
  {
    name: "Hilos acrílicos",
    description: "Versatilidad y variedad para tus tejidos.",
    emoji: "🧵",
    color: "bg-[#D9DDCB]",
  },
  {
    name: "Algodones",
    description: "Ideal para creaciones especiales.",
    emoji: "🪡",
    color: "bg-[#E9DCC5]",
  },
];