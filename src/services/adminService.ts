
import { supabase } from "../lib/supabase";

const STORAGE_BUCKET = "productos";

export interface AdminColor {
  id: string;
  code: string;
  image: string;
  detailImage: string;
  available: boolean;
  active: boolean;
  productId: string;
  product: string;
  brand: string;
  category: string;
}

export interface AdminProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
}

export interface NewColorData {
  productId: string;
  code: string;
  yarnImage: File;
  detailImage: File;
}

function getExtension(file: File): string {
  const extensions: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };

  const extension = extensions[file.type];

  if (!extension) {
    throw new Error("Formato no permitido. Usa JPG, PNG o WEBP.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Cada fotografía debe pesar como máximo 5 MB.");
  }

  return extension;
}

// Verificar si el usuario es administrador
export async function isAdmin(): Promise<boolean> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) return false;

  const { data, error } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Error verificando administrador:", error);
    return false;
  }

  return !!data;
}

// Obtener productos existentes
export async function getAdminProducts(): Promise<AdminProduct[]> {
  const { data, error } = await supabase
    .from("productos")
    .select(`
      id,
      nombre,
      marcas!inner (
        nombre,
        categorias!inner (
          nombre
        )
      )
    `)
    .order("nombre");

  if (error) throw error;

  return data.flatMap((product) => {
    const brand = Array.isArray(product.marcas)
      ? product.marcas[0]
      : product.marcas;

    if (!brand) return [];

    const category = Array.isArray(brand.categorias)
      ? brand.categorias[0]
      : brand.categorias;

    if (!category) return [];

    return [{
      id: product.id,
      name: product.nombre,
      brand: brand.nombre,
      category: category.nombre,
    }];
  });
}

// Obtener todos los colores
export async function getAdminColors(): Promise<AdminColor[]> {
  const { data, error } = await supabase
    .from("productos")
    .select(`
      id,
      nombre,
      marcas!inner (
        nombre,
        categorias!inner (
          nombre
        )
      ),
      colores (
        id,
        codigo_color,
        imagen_url,
        imagen_detalle_url,
        disponible,
        activa
      )
    `);

  if (error) throw error;

  return data.flatMap((product) => {
    const brand = Array.isArray(product.marcas)
      ? product.marcas[0]
      : product.marcas;

    if (!brand) return [];

    const category = Array.isArray(brand.categorias)
      ? brand.categorias[0]
      : brand.categorias;

    if (!category) return [];

    return product.colores.map((color) => ({
      id: color.id,
      code: color.codigo_color,
      image: color.imagen_url ?? "",
      detailImage: color.imagen_detalle_url ?? "",
      available: color.disponible,
      active: color.activa,
      productId: product.id,
      product: product.nombre,
      brand: brand.nombre,
      category: category.nombre,
    }));
  });
}

// Agregar un color nuevo con sus dos fotografías
export async function addAdminColor(
  input: NewColorData
): Promise<void> {
  const { productId, code, yarnImage, detailImage } = input;

  const normalizedCode = code.trim();

  if (!/^[a-zA-Z0-9_-]{1,30}$/.test(normalizedCode)) {
    throw new Error("El código contiene caracteres no permitidos.");
  }

  const yarnExtension = getExtension(yarnImage);
  const detailExtension = getExtension(detailImage);

  // Comprobar que el código no exista para este producto
  const { data: existingColor, error: checkError } = await supabase
    .from("colores")
    .select("id")
    .eq("producto_id", productId)
    .eq("codigo_color", normalizedCode)
    .maybeSingle();

  if (checkError) throw checkError;

  if (existingColor) {
    throw new Error("Ese código ya existe para este producto.");
  }

  const folder = `${productId}/${normalizedCode}/${crypto.randomUUID()}`;

  const yarnPath = `${folder}/ovillo.${yarnExtension}`;
  const detailPath = `${folder}/textura.${detailExtension}`;

  const uploadedPaths: string[] = [];

  try {
    // Subir fotografía del ovillo
    const { error: yarnError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(yarnPath, yarnImage, {
        contentType: yarnImage.type,
        upsert: false,
      });

    if (yarnError) throw yarnError;

    uploadedPaths.push(yarnPath);

    // Subir fotografía de textura
    const { error: detailError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(detailPath, detailImage, {
        contentType: detailImage.type,
        upsert: false,
      });

    if (detailError) throw detailError;

    uploadedPaths.push(detailPath);

    const { data: yarnUrl } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(yarnPath);

    const { data: detailUrl } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(detailPath);

    // Insertar registro en PostgreSQL
    const { error: insertError } = await supabase
      .from("colores")
      .insert({
        producto_id: productId,
        codigo_color: normalizedCode,
        imagen_url: yarnUrl.publicUrl,
        imagen_detalle_url: detailUrl.publicUrl,
        disponible: true,
        activa: true,
      });

    if (insertError) throw insertError;
  } catch (error) {
    // Intentar eliminar las fotografías si falla la operación
    if (uploadedPaths.length > 0) {
      const { error: cleanupError } = await supabase.storage
        .from(STORAGE_BUCKET)
        .remove(uploadedPaths);

      if (cleanupError) {
        console.error("No se pudieron limpiar las imágenes:", cleanupError);
      }
    }

    throw error;
  }
}

// Cambiar disponibilidad
export async function updateColorAvailability(
  colorId: string,
  available: boolean
): Promise<void> {
  const { error } = await supabase
    .from("colores")
    .update({ disponible: available })
    .eq("id", colorId);

  if (error) throw error;
}

// Mostrar u ocultar un color
export async function updateColorVisibility(
  colorId: string,
  active: boolean
): Promise<void> {
  const { error } = await supabase
    .from("colores")
    .update({ activa: active })
    .eq("id", colorId);

  if (error) throw error;
}
