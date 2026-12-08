
import { createClient } from "@supabase/supabase-js";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Faltan las credenciales de .env.upload.local");
}

const supabase = createClient(supabaseUrl, supabaseKey);

const BUCKET = "productos";
const IMAGE_DIR = path.resolve("imagenes-lana-favori");

const codes = [
  "000", "005", "011", "014", "015",
  "018", "019", "022", "027", "028",
  "033", "034", "035", "045",
  "059", "060", "061", "077", "078",
  "083", "087", "088", "099", "103",
  "104", "107", "113", "114", "119",
  "120", "132", "135", "138", "145",
  "146", "147", "150", "220", "999",
];

async function main() {
  // Verificar carpeta
  if (!existsSync(IMAGE_DIR)) {
    throw new Error(`No existe la carpeta: ${IMAGE_DIR}`);
  }

  const files = await readdir(IMAGE_DIR);

  // Comprobar las 80 fotografías antes de subir
  const expectedFiles = codes.flatMap((code) => [
    `${code}o.jpg`,
    `${code}t.jpg`,
  ]);

  const missingFiles = expectedFiles.filter(
    (file) => !files.includes(file)
  );

  if (missingFiles.length > 0) {
    throw new Error(
      `Faltan ${missingFiles.length} fotografías:\n${missingFiles.join("\n")}`
    );
  }

  const jpgFiles = files.filter((file) => /\.jpe?g$/i.test(file));

  if (jpgFiles.length !== 78) {
    throw new Error(
      `Se esperaban 78 JPG, pero se encontraron ${jpgFiles.length}.`
    );
  }

  console.log("Verificación de fotografías completada.");

  // Buscar el producto Favori
  const { data: product, error: productError } = await supabase
    .from("productos")
    .select("id, marcas!inner(nombre)")
    .eq("nombre", "Favori")
    .eq("marcas.nombre", "Favori")
    .single();

  if (productError) throw productError;

  // Recuperar los registros de colores
  const { data: colors, error: colorsError } = await supabase
    .from("colores")
    .select("id, codigo_color")
    .eq("producto_id", product.id);

  if (colorsError) throw colorsError;

  const colorByCode = new Map(
    colors.map((color) => [color.codigo_color, color])
  );

  const missingCodes = codes.filter(
    (code) => !colorByCode.has(code)
  );

  if (missingCodes.length > 0) {
    throw new Error(
      `Faltan códigos en Supabase: ${missingCodes.join(", ")}`
    );
  }

  console.log("Producto y 40 códigos verificados.");

  // Subir fotografías y actualizar sus URL
  for (const code of codes) {
    const color = colorByCode.get(code);

    const images = [
      {
        file: `${code}o.jpg`,
        column: "imagen_url",
      },
      {
        file: `${code}t.jpg`,
        column: "imagen_detalle_url",
      },
    ];

    const urls = {};

    for (const image of images) {
      const filePath = path.join(IMAGE_DIR, image.file);
      const storagePath = `favori/${code}/${image.file}`;

      // Leer el contenido real de la fotografía
      const fileBuffer = await readFile(filePath);

      // Subir fotografía a Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(storagePath, fileBuffer, {
          contentType: "image/jpeg",
          upsert: true,
        });

      if (uploadError) throw uploadError;

      // Obtener URL pública
      const { data: publicData } = supabase.storage
        .from(BUCKET)
        .getPublicUrl(storagePath);

      urls[image.column] = publicData.publicUrl;
    }

    // Actualizar las URL del color en PostgreSQL
    const { error: updateError } = await supabase
      .from("colores")
      .update(urls)
      .eq("id", color.id);

    if (updateError) throw updateError;

    console.log(`Código ${code}: fotografías cargadas.`);
  }

  console.log("¡Carga de Favori completada!");
  console.log("40 códigos actualizados con sus dos fotografías.");
}

main().catch((error) => {
  console.error("Error durante la carga:", error.message);
  process.exitCode = 1;
});
