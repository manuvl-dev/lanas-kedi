export interface ProductColor {
  name: string;
  image: string;
  status: "Disponible" | "Agotado";
}

export interface Product {
  id: string;
  brand: string;
  category: string;
  price: number;
  colors: ProductColor[];
}

const createColors = (names: string[]): ProductColor[] =>
  names.map((name) => ({
    name,
    image: "🧶",
    status: "Disponible",
  }));

export const products: Product[] = [
  // LANAS
  {
    id: "dora",
    brand: "Dora",
    category: "Lanas",
    price: 2990,
    colors: createColors(["Rojo", "Azul", "Verde", "Amarillo", "Blanco", "Negro"])
    .map((color) =>
    color.name === "Rojo"
      ? { ...color, status: "Agotado" }
      : color
  ),
},
  
  {
    id: "favori",
    brand: "Favori",
    category: "Lanas",
    price: 3490,
    colors: createColors(["Rojo", "Azul", "Verde", "Amarillo", "Blanco", "Negro"]),
  },
  {
    id: "atlas",
    brand: "Atlas",
    category: "Lanas",
    price: 3290,
    colors: createColors(["Rojo", "Azul", "Verde", "Amarillo", "Blanco", "Negro"]),
  },
  {
    id: "atlas-sport",
    brand: "Atlas Sport",
    category: "Lanas",
    price: 3990,
    colors: createColors(["Rojo", "Azul", "Verde", "Amarillo", "Blanco", "Negro"]),
  },

  // LANAS DE BEBÉ
  {
    id: "super-bebe",
    brand: "Super Bebé",
    category: "Lanas de Bebé",
    price: 2990,
    colors: createColors(["Blanco", "Rosado", "Celeste", "Amarillo"]),
  },
  {
    id: "bebe-favori",
    brand: "Bebé Favori",
    category: "Lanas Bebé",
    price: 3490,
    colors: createColors(["Blanco", "Rosado", "Celeste", "Amarillo"]),
  },

  // HILOS ACRÍLICOS
  {
    id: "freetime",
    brand: "Freetime",
    category: "Hilos Acrílicos",
    price: 1990,
    colors: createColors(["Rojo", "Azul", "Verde", "Amarillo", "Blanco", "Negro"]),
  },
  {
    id: "margarita",
    brand: "Margarita",
    category: "Hilos Acrílicos",
    price: 2290,
    colors: createColors(["Rojo", "Azul", "Verde", "Amarillo", "Blanco", "Negro"]),
  },
  {
    id: "ukryl-perle",
    brand: "Ukryl Perle",
    category: "Hilos Acrílicos",
    price: 2490,
    colors: createColors(["Rojo", "Azul", "Verde", "Amarillo", "Blanco", "Negro"]),
  },

  // ALGODONES
  {
    id: "madame-cotton",
    brand: "Madame Cotton",
    category: "Algodones",
    price: 4990,
    colors: createColors(["Burdeo", "Blanco", "Negro", "Azul"]),
  },
];