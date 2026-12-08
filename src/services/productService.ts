
import { supabase } from "../lib/supabase";
import type { Product } from "../data/products";

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("productos")
    .select(`
      id,
      nombre,
      precio,
      marcas!inner (
        nombre,
        activa,
        categorias!inner (
          nombre,
          activa
        )
      ),
      colores (
        codigo_color,
        imagen_url,
        imagen_detalle_url,
        disponible,
        activa
      )
    `)
    .eq("activo", true)
    .eq("marcas.activa", true)
    .eq("marcas.categorias.activa", true)
    .eq("colores.activa", true);

  if (error) {
    throw error;
  }
  console.log(
  "Colores recibidos desde Supabase:",
  data.flatMap((product) =>
    product.colores.map((color) => ({
      codigo: color.codigo_color,
      disponible: color.disponible,
      activa: color.activa,
    }))
  )
  );

  return data.map((product) => {
    // Normalizar relaciones
    const brand = Array.isArray(product.marcas)
      ? product.marcas[0]
      : product.marcas;

    const category = Array.isArray(brand.categorias)
      ? brand.categorias[0]
      : brand.categorias;

    return {
      id: product.id,
      brand: brand.nombre,
      category: category.nombre,
      price: Number(product.precio),

      colors: product.colores.map((color) => ({
        code: color.codigo_color,
        image: color.imagen_url ?? "",
        detailImage: color.imagen_detalle_url ?? "",
        status: color.disponible
          ? "Disponible"
          : "Agotado",
      })),
    };
  });
}
