
import { useState } from "react";
import { products } from "../data/products";
import type { Product, ProductColor } from "../data/products";
import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_NUMBER = "569XXXXXXXX";

const categoryOrder = [
  "Lanas",
  "Lanas de Bebé",
  "Hilos Acrílicos",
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
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0]
  );

  const brandId = `marca-${product.brand
    .toLowerCase()
    .replaceAll(" ", "-")}`;

  return (
    <article
      id={brandId}
      className="scroll-mt-8 overflow-hidden rounded-2xl border border-chocolate/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      {/* Imagen del color seleccionado */}
      <div className="flex aspect-[16/9] flex-col items-center justify-center gap-2 bg-sage/30">
        <span className="text-7xl">{selectedColor.image}</span>

        <span className="text-sm font-medium text-chocolate">
          {selectedColor.name}
        </span>
      </div>

      {/* Información del producto */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-chocolate/60">
              {product.category}
            </p>

            <h4 className="mt-1 font-serif text-xl text-chocolate">
              {product.brand}
            </h4>
          </div>

          <span className="whitespace-nowrap font-semibold text-chocolate">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Selector de colores */}
        <div className="mt-5">
          <p className="mb-3 text-sm font-semibold text-chocolate">
            Selecciona un color
          </p>

          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => {
              const isSelected = selectedColor.name === color.name;
              const isUnavailable = color.status === "Agotado";

              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  disabled={isUnavailable}
                  aria-pressed={isSelected}
                  title={color.status}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-all ${
                    isSelected
                      ? "border-rose bg-rose text-white"
                      : "border-chocolate/20 text-chocolate hover:border-rose"
                  } ${
                    isUnavailable
                      ? "cursor-not-allowed opacity-40 line-through"
                      : ""
                  }`}
                >
                  {color.name}
                </button>
              );
            })}
          </div>

          {/* Estado del color seleccionado */}
          <div className="mt-4 flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                selectedColor.status === "Disponible"
                  ? "bg-green-600"
                  : "bg-red-500"
              }`}
            />

            <span className="text-xs text-chocolate/70">
              {selectedColor.status}
            </span>
          </div>

          {/* Botón de WhatsApp según disponibilidad */}
          {selectedColor.status === "Disponible" ? (
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `¡Hola! Me interesa este producto:\n\nMarca: ${product.brand}\nCategoría: ${product.category}\nColor: ${selectedColor.name}\nPrecio: ${formatPrice(product.price)}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1DA851]"
            >
              <FaWhatsapp size={20} />
              Lo quiero
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-gray-300 px-5 py-3 text-sm font-semibold text-gray-500"
            >
              Agotado
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function Catalog() {
  return (
    <section
      id="catalogo"
      className="mx-auto max-w-7xl px-6 pt-6 pb-16"
    >
      {/* Encabezado */}
      <div className="mb-10 text-center">
        <h2 className="mt-2 font-serif text-3xl text-rose md:text-4xl">
          Nuestro catálogo
        </h2>

        <p className="mt-3 text-sm text-chocolate md:text-base">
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

              {/* Productos */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Catalog;
