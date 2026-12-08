
export interface ProductColor {
  code: string;
  image: string;
  detailImage: string;
  status: "Disponible" | "Agotado";
}

export interface Product {
  id: string;
  brand: string;
  category: string;
  price: number;
  colors: ProductColor[];
};


  /*
  // MARCAS DE PRUEBA - LANAS

  {
    id: "dora",
    brand: "Dora",
    category: "Lanas",
    price: 2990,
    colors: createColors(["001", "002"]),
  },
  {
    id: "atlas",
    brand: "Atlas",
    category: "Lanas",
    price: 3290,
    colors: createColors(["001", "002"]),
  },
  {
    id: "atlas-sport",
    brand: "Atlas Sport",
    category: "Lanas",
    price: 3990,
    colors: createColors(["001", "002"]),
  },

  // LANAS DE BEBÉ

  {
    id: "super-bebe",
    brand: "Super Bebé",
    category: "Lanas de Bebé",
    price: 2990,
    colors: createColors(["001", "002"]),
  },
  {
    id: "bebe-favori",
    brand: "Bebé Favori",
    category: "Lanas de Bebé",
    price: 3490,
    colors: createColors(["001", "002"]),
  },

  // HILOS ACRÍLICOS

  {
    id: "freetime",
    brand: "Freetime",
    category: "Hilos acrílicos",
    price: 1990,
    colors: createColors(["001", "002"]),
  },
  {
    id: "margarita",
    brand: "Margarita",
    category: "Hilos acrílicos",
    price: 2290,
    colors: createColors(["001", "002"]),
  },
  {
    id: "ukryl-perle",
    brand: "Ukryl Perle",
    category: "Hilos acrílicos",
    price: 2490,
    colors: createColors(["001", "002"]),
  },

  // ALGODONES

  {
    id: "madame-cotton",
    brand: "Madame Cotton",
    category: "Algodones",
    price: 4990,
    colors: createColors(["001", "002"]),
  },
  */

