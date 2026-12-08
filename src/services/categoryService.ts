import { supabase } from "../lib/supabase";
import type { Category } from "../data/categories";

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categorias")
    .select("id, nombre, descripcion, activa")
    .eq("activa", true)
    .order("nombre");

  if (error) {
    throw error;
  }

  return data.map((category) => ({
    name: category.nombre,
    description: category.descripcion ?? "",
    emoji: "🧶",
    color: "bg-[#E8D5D0]",
  }));
}