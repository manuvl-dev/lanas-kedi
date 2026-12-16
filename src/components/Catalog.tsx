
import { useEffect, useState } from "react";
import type { Product, ProductColor } from "../data/products";
import { getProducts } from "../services/productService";
import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_NUMBER = "56937077412";

const categoryOrder = [
  "Lanas",
  "Lanas de Bebé",
  "Hilos acrílicos",
  "Algodones",
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(price);
}

function ProductCard({ product }: { product: Product }) {
  const sortedColors = [...product.colors].sort(
    (a, b) => Number(a.code) - Number(b.code)
  );
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(
    product.colors[0] ?? null
  );

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const brandId = `marca-${product.brand
    .toLowerCase()
    .replaceAll(" ", "-")}`;

  if (!selectedColor) return null;

  const productPreviewUrl =
    `https://lanas-kedi.vercel.app/producto/` +
    `${encodeURIComponent(product.brand)}/` +
    `${encodeURIComponent(selectedColor.code)}`;

  const whatsappMessage =
    `¡Hola! Me interesa este producto:\n\n` +
    `Marca: ${product.brand}\n` +
    `Categoría: ${product.category}\n` +
    `Código: ${selectedColor.code}\n` +
    `Precio: ${formatPrice(product.price)}\n\n` +
    `${productPreviewUrl}`;

  return (
    <article
      id={brandId}
      className="mx-auto w-full max-w-4xl scroll-mt-8 overflow-hidden rounded-2xl border border-chocolate/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="p-5 md:p-7">
        {/* Información del producto */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-chocolate/60">
              {product.category}
            </p>

            <h4 className="mt-1 font-serif text-2xl text-chocolate">
              {product.brand}
            </h4>
          </div>

          <span className="whitespace-nowrap font-semibold text-lg text-chocolate">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Selector de tonalidades */}
        <div className="mt-6">
          <label className="mb-2 block text-sm font-semibold text-chocolate">
            Selecciona una tonalidad
          </label>

          <div className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              className="flex w-full items-center justify-between rounded-xl border border-chocolate/20 bg-cream/40 px-4 py-3 text-left text-chocolate transition-colors hover:border-rose"
            >
              <span>
                Código <strong className="ml-1">{selectedColor.code}</strong>
              </span>

              <svg
                className={`h-5 w-5 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  d="m6 9 6 6 6-6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-64 overflow-y-auto rounded-xl border border-chocolate/10 bg-white p-3 shadow-lg">
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 md:grid-cols-6">
                  {sortedColors.map((color) => {
                    const isSelected =
                      selectedColor.code === color.code;

                    return (
                      <button
                        key={color.code}
                        type="button"
                        onClick={() => {
                          setSelectedColor(color);
                          setDropdownOpen(false);
                        }}
                        aria-pressed={isSelected}
                        className={`rounded-lg border px-2 py-2 text-sm font-medium transition-colors ${
                          isSelected
                            ? "border-rose bg-rose text-white"
                            : "border-chocolate/15 text-chocolate hover:border-rose hover:bg-cream"
                        }`}
                      >
                        {color.code}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Fotografías del color seleccionado */}
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-chocolate">
              Código {selectedColor.code}
            </p>

            <span
              className={`text-xs font-medium ${
                selectedColor.status === "Disponible"
                  ? "text-green-700"
                  : "text-red-600"
              }`}
            >
              {selectedColor.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-5">
            <div>
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-sage/30">
                {selectedColor.image ? (
                  <img
                    src={selectedColor.image}
                    alt={`Ovillo ${product.brand} código ${selectedColor.code}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-5xl">🧶</span>
                )}
              </div>

              <p className="mt-2 text-center text-xs text-chocolate/60">
                Ovillo
              </p>
            </div>

            <div>
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-sage/30">
                {selectedColor.detailImage ? (
                  <img
                    src={selectedColor.detailImage}
                    alt={`Textura ${product.brand} código ${selectedColor.code}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-5xl">🧵</span>
                )}
              </div>

              <p className="mt-2 text-center text-xs text-chocolate/60">
                Textura
              </p>
            </div>
          </div>
        </div>

        {/* Botón de WhatsApp */}
        {selectedColor.status === "Disponible" ? (
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              whatsappMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1DA851]"
          >
            <FaWhatsapp size={20} />
            Lo quiero
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-gray-300 px-5 py-3 text-sm font-semibold text-gray-500"
          >
            Agotado
          </button>
        )}
      </div>
    </article>
  );
}

function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        console.log(
          "Productos cargados:",
          data.map((product) => ({
            marca: product.brand,
            codigos: product.colors.map((color) => color.code),
          }))
        );

        setProducts(data);
      } catch (err) {
        console.error("Error al cargar productos:", err);
        setError("No fue posible cargar los productos.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <section
      id="catalogo"
      className="mx-auto max-w-7xl px-6 pt-6 pb-16"
    >
      {/* Encabezado */}
      <div className="mb-10 text-center">
        <h2 className="mt-10 font-serif text-5xl text-chocolate md:text-5xl">
          Nuestro catálogo
        </h2>

        <p className="mt-2 text-sm text-rose  md:text-base">
          Encuentra los materiales ideales para tus próximos proyectos.
        </p>
      </div>

      {/* Categorías y productos */}
      <div className="space-y-14">
        {categoryOrder.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.category === category
          );

          const categoryId = `categoria-${category
            .toLowerCase()
            .replaceAll(" ", "-")}`;

          return (
            <div
              key={category}
              id={categoryId}
              className="scroll-mt-8"
            >
              {/* Título de categoría */}
              <div className="mb-6 border-b border-chocolate/10 pb-3">
                <h3 className="font-serif text-2xl text-chocolate">
                  {category}
                </h3>
              </div>

              {loading ? (
                <p className="rounded-xl bg-white/60 px-5 py-8 text-center text-sm text-chocolate/60">
                  Cargando productos...
                </p>
              ) : error ? (
                <p className="rounded-xl bg-white/60 px-5 py-8 text-center text-sm text-red-600">
                  {error}
                </p>
              ) : categoryProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {categoryProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-white/60 px-5 py-8 text-center text-sm text-chocolate/60">
                  Próximamente encontrarás productos de esta colección.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Catalog;
