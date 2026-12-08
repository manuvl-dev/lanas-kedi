
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_ANON_KEY!
);

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export default async function handler(req: any, res: any) {
  const brandName = String(req.query.brand || "");
  const colorCode = String(req.query.code || "");

  if (!brandName || !colorCode) {
    return res.status(400).send("Faltan datos del producto");
  }

  try {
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
        colores!inner (
          codigo_color,
          imagen_url,
          disponible,
          activa
        )
      `)
      .eq("activo", true)
      .eq("marcas.activa", true)
      .eq("marcas.categorias.activa", true)
      .ilike("marcas.nombre", brandName)
      .eq("colores.codigo_color", colorCode)
      .eq("colores.activa", true)
      .limit(1)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).send("Producto no encontrado");
    }

    const brand = Array.isArray(data.marcas)
      ? data.marcas[0]
      : data.marcas;

    const category = Array.isArray(brand.categorias)
      ? brand.categorias[0]
      : brand.categorias;

    const color = Array.isArray(data.colores)
      ? data.colores[0]
      : data.colores;

    if (!color?.imagen_url) {
      return res.status(404).send("Imagen no encontrada");
    }

    const title = `${brand.nombre} - Color ${color.codigo_color}`;
    const description =
      `${category.nombre} | ${formatPrice(data.precio)} | Lanas Kedi`;

    const image = color.imagen_url;
    const productUrl =
      `https://${req.headers.host}${req.url.split("?")[0]}`;

    function formatPrice(price: number) {
      return `$${Number(price).toLocaleString("es-CL")}`;
    }

    const safeTitle = escapeHtml(title);
    const safeDescription = escapeHtml(description);
    const safeImage = escapeHtml(image);
    const safeUrl = escapeHtml(productUrl);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=60, stale-while-revalidate=300"
    );

    return res.status(200).send(`
      <!DOCTYPE html>
      <html lang="es">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />

          <title>${safeTitle} | Lanas Kedi</title>

          <meta name="description" content="${safeDescription}" />

          <meta property="og:type" content="product" />
          <meta property="og:title" content="${safeTitle}" />
          <meta property="og:description" content="${safeDescription}" />
          <meta property="og:image" content="${safeImage}" />
          <meta property="og:image:alt" content="${safeTitle}" />
          <meta property="og:url" content="${safeUrl}" />
          <meta property="og:site_name" content="Lanas Kedi" />

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="${safeTitle}" />
          <meta name="twitter:description" content="${safeDescription}" />
          <meta name="twitter:image" content="${safeImage}" />
        </head>

        <body style="
          font-family: Arial, sans-serif;
          background: #F5F2E8;
          color: #403020;
          text-align: center;
          padding: 40px 20px;
        ">
          <img
            src="${safeImage}"
            alt="${safeTitle}"
            style="max-width: 320px; width: 100%; border-radius: 16px;"
          />

          <h1>${safeTitle}</h1>
          <p>${safeDescription}</p>

          <a
            href="https://${req.headers.host}/#catalogo"
            style="
              display: inline-block;
              background: #C06070;
              color: white;
              padding: 12px 24px;
              border-radius: 24px;
              text-decoration: none;
            "
          >
            Visitar Lanas Kedi
          </a>
        </body>
      </html>
    `);

  } catch (error) {
    console.error("Error generando vista previa:", error);
    return res.status(500).send("Error al cargar el producto");
  }
}
