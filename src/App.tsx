
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import CategoryCard from "./components/CategoryCard";
import Catalog from "./components/Catalog";
import { getProducts } from "./services/productService";

import type { Category } from "./data/categories";
import { getCategories } from "./services/categoryService";

function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [productCount, setProductCount] = useState(0);
  const [colorCount, setColorCount] = useState(0);

  useEffect(() => {
    
    async function loadCategories() {
      try {
        const data = await getCategories();
        setCategories(data);

        const products = await getProducts();
        setProductCount(products.length);
        setColorCount(
          products.reduce(
            (total, product) => total + product.colors.length,
            0
          )
        );
      } catch (err) {
        console.error("Error al cargar los datos:", err);
        setError("No fue posible cargar los datos.");
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);



  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      <main>
        {/* Portada */}
        <section className="flex flex-col items-center px-6 pt-12 pb-8 text-center md:pt-14 md:pb-12">
          <div className="relative inline-block">
            <h1 className="font-['Dancing_Script'] text-5xl font-bold tracking-wide text-chocolate md:text-9xl">
              Lanas Kedi
            </h1>

            {/* Corazón decorativo */}
            <svg
              viewBox="0 0 90 85"
              className="absolute -right-12 -top-5 h-14 w-14 rotate-6 md:-right-16 md:-top-7 md:h-20 md:w-20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M43 64 C35 55 16 40 20 25 C24 10 40 17 44 32 C50 16 68 13 73 28 C79 43 57 57 43 64Z"
                stroke="#C06070"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M12 13 L3 5 M77 8 L84 0 M82 34 L90 32"
                stroke="#C06070"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-3 text-sm tracking-[0.2em] text-chocolate/70 md:text-base">
            Lanas que abrigan, ideas que crean
          </p>
        </section>

        {/* Categorías desde Supabase */}
        <section
          id="categorias"
          className="mx-auto max-w-7xl px-6 pt-6 pb-16"
        >
          <h2 className="mb-8 text-center font-serif text-2xl text-chocolate">
            Descubre nuestras colecciones
          </h2>
          {/* <p className="text-center text-sm text-chocolate">
            Productos: {productCount} | Códigos de colores: {colorCount}
          </p> */}

          {loading ? (
            <p className="text-center text-chocolate/60">
              Cargando categorías...
            </p>
          ) : error ? (
            <p className="text-center text-red-600">
              {error}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <CategoryCard
                  key={category.name}
                  category={category}
                />
              ))}
            </div>
          )}
        </section>

        {/* Catálogo */}
        <Catalog />
      </main>
    </div>
  );
}

export default App;
