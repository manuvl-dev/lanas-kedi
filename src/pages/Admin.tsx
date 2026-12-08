
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { logout } from "../services/authService";

import {
  getAdminColors,
  getAdminProducts,
  addAdminColor,
  updateColorAvailability,
  updateColorVisibility,
} from "../services/adminService";

import type {
  AdminColor,
  AdminProduct,
} from "../services/adminService";

function Admin() {
  const navigate = useNavigate();

  const [colors, setColors] = useState<AdminColor[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");

  // Formulario de nuevo color
  const [showForm, setShowForm] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [newCode, setNewCode] = useState("");
  const [yarnImage, setYarnImage] = useState<File | null>(null);
  const [detailImage, setDetailImage] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  // Cargar productos y colores
  useEffect(() => {
    async function loadData() {
      try {
        const [colorsData, productsData] = await Promise.all([
          getAdminColors(),
          getAdminProducts(),
        ]);

        setColors(colorsData);
        setProducts(productsData);

        if (productsData.length > 0) {
          const firstProduct = productsData[0];

          setSelectedCategory(firstProduct.category);
          setSelectedBrand(firstProduct.brand);
          setSelectedProductId(firstProduct.id);
        }
      } catch (err) {
        console.error("Error cargando administración:", err);
        setError("No fue posible cargar los productos y colores.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Categorías disponibles
  const categories = useMemo(
    () =>
      [...new Set(products.map((product) => product.category))].sort(),
    [products]
  );

  // Marcas del tipo seleccionado
  const brands = useMemo(
    () =>
      [...new Set(
        products
          .filter((product) => product.category === selectedCategory)
          .map((product) => product.brand)
      )].sort(),
    [products, selectedCategory]
  );

  // Productos de la marca y categoría seleccionadas
  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          product.category === selectedCategory &&
          product.brand === selectedBrand
      ),
    [products, selectedCategory, selectedBrand]
  );

  // Colores de la selección actual
  const filteredColors = useMemo(
    () =>
      colors
        .filter(
          (color) =>
            color.category === selectedCategory &&
            color.brand === selectedBrand
        )
        .sort((a, b) => Number(a.code) - Number(b.code)),
    [colors, selectedCategory, selectedBrand]
  );

  const availableCount = filteredColors.filter(
    (color) => color.available
  ).length;

  function handleCategoryChange(category: string) {
    setSelectedCategory(category);

    const firstBrand = products.find(
      (product) => product.category === category
    )?.brand ?? "";

    setSelectedBrand(firstBrand);

    const firstProduct = products.find(
      (product) =>
        product.category === category &&
        product.brand === firstBrand
    );

    setSelectedProductId(firstProduct?.id ?? "");
  }

  function handleBrandChange(brand: string) {
    setSelectedBrand(brand);

    const firstProduct = products.find(
      (product) =>
        product.category === selectedCategory &&
        product.brand === brand
    );

    setSelectedProductId(firstProduct?.id ?? "");
  }

  function resetForm() {
    setNewCode("");
    setYarnImage(null);
    setDetailImage(null);
    setFormMessage("");
  }

  // Agregar color
  async function handleAddColor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setFormMessage("");
    setError("");

    if (!selectedProductId) {
      setFormMessage("Selecciona un producto.");
      return;
    }

    if (!yarnImage || !detailImage) {
      setFormMessage("Debes seleccionar las dos fotografías.");
      return;
    }

    setSaving(true);

    try {
      await addAdminColor({
        productId: selectedProductId,
        code: newCode,
        yarnImage,
        detailImage,
      });

      // Actualizar colores desde Supabase
      const updatedColors = await getAdminColors();
      setColors(updatedColors);

      resetForm();
      setShowForm(false);

      setFormMessage("¡Color agregado correctamente!");
    } catch (err) {
      console.error("Error agregando color:", err);

      setFormMessage(
        err instanceof Error
          ? err.message
          : "No fue posible guardar el color."
      );
    } finally {
      setSaving(false);
    }
  }

  // Cambiar disponibilidad
  async function handleAvailability(color: AdminColor) {
    setUpdating(color.id);
    setError("");

    try {
      const newAvailability = !color.available;

      await updateColorAvailability(color.id, newAvailability);

      setColors((current) =>
        current.map((item) =>
          item.id === color.id
            ? { ...item, available: newAvailability }
            : item
        )
      );
    } catch (err) {
      console.error("Error actualizando disponibilidad:", err);
      setError("No fue posible actualizar la disponibilidad.");
    } finally {
      setUpdating(null);
    }
  }

  // Cambiar visibilidad
  async function handleVisibility(color: AdminColor) {
    setUpdating(color.id);
    setError("");

    try {
      const newVisibility = !color.active;

      await updateColorVisibility(color.id, newVisibility);

      setColors((current) =>
        current.map((item) =>
          item.id === color.id
            ? { ...item, active: newVisibility }
            : item
        )
      );
    } catch (err) {
      console.error("Error actualizando visibilidad:", err);
      setError("No fue posible actualizar la visibilidad.");
    } finally {
      setUpdating(null);
    }
  }

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Error cerrando sesión:", err);
      setError("No fue posible cerrar la sesión.");
    }
  }

  return (
    <div className="min-h-screen bg-cream px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Encabezado */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-['Dancing_Script'] text-5xl font-bold text-chocolate">
              Lanas Kedi
            </h1>

            <p className="mt-2 text-sm text-chocolate/70">
              Panel de administración
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-xl bg-rose px-5 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Cerrar sesión
          </button>
        </header>

        {/* Resumen */}
        <section className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-chocolate/60">
              Total de colores
            </p>
            <p className="mt-2 text-3xl font-bold text-chocolate">
              {filteredColors.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-chocolate/60">
              Disponibles
            </p>
            <p className="mt-2 text-3xl font-bold text-green-700">
              {availableCount}
            </p>
          </div>

          <div className="col-span-2 rounded-2xl bg-white p-5 shadow-sm md:col-span-1">
            <p className="text-sm text-chocolate/60">
              Agotados
            </p>
            <p className="mt-2 text-3xl font-bold text-red-600">
              {filteredColors.length - availableCount}
            </p>
          </div>
        </section>

        {/* Filtros */}
        <section className="mt-10 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-chocolate">
            Seleccionar productos
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-medium text-chocolate"
              >
                Tipo de producto
              </label>

              <select
                id="category"
                value={selectedCategory}
                onChange={(event) =>
                  handleCategoryChange(event.target.value)
                }
                disabled={loading || categories.length === 0}
                className="w-full rounded-xl border border-sage bg-cream/40 px-4 py-3 text-chocolate outline-none focus:border-rose"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="brand"
                className="mb-2 block text-sm font-medium text-chocolate"
              >
                Marca
              </label>

              <select
                id="brand"
                value={selectedBrand}
                onChange={(event) =>
                  handleBrandChange(event.target.value)
                }
                disabled={loading || brands.length === 0}
                className="w-full rounded-xl border border-sage bg-cream/40 px-4 py-3 text-chocolate outline-none focus:border-rose"
              >
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Gestión de colores */}
        <section className="mt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-chocolate">
                {selectedBrand || "Productos"}
              </h2>

              <p className="mt-1 text-sm text-chocolate/60">
                Administra la disponibilidad y visibilidad de cada color.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setFormMessage("");
                setShowForm((current) => !current);
              }}
              disabled={loading || filteredProducts.length === 0}
              className="flex items-center gap-2 rounded-xl bg-rose px-5 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              <span className="text-xl">+</span>
              Agregar color
            </button>
          </div>

          {/* Formulario de nuevo color */}
          {showForm && (
            <form
              onSubmit={handleAddColor}
              className="mb-8 rounded-2xl border border-sage/50 bg-white p-5 shadow-sm md:p-7"
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-chocolate">
                  Registrar nuevo color
                </h3>

                <p className="mt-1 text-sm text-chocolate/60">
                  Completa los datos y selecciona las dos fotografías.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* Producto */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="newProduct"
                    className="mb-2 block text-sm font-medium text-chocolate"
                  >
                    Producto
                  </label>

                  <select
                    id="newProduct"
                    value={selectedProductId}
                    onChange={(event) =>
                      setSelectedProductId(event.target.value)
                    }
                    required
                    className="w-full rounded-xl border border-sage bg-cream/40 px-4 py-3 text-chocolate outline-none focus:border-rose"
                  >
                    {filteredProducts.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Código */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="newCode"
                    className="mb-2 block text-sm font-medium text-chocolate"
                  >
                    Código del color
                  </label>

                  <input
                    id="newCode"
                    type="text"
                    value={newCode}
                    onChange={(event) => setNewCode(event.target.value)}
                    placeholder="Ejemplo: 040"
                    maxLength={30}
                    required
                    className="w-full rounded-xl border border-sage bg-cream/40 px-4 py-3 text-chocolate outline-none focus:border-rose"
                  />

                  <p className="mt-1 text-xs text-chocolate/50">
                    No se permiten códigos repetidos dentro del mismo producto.
                  </p>
                </div>

                {/* Fotografía del ovillo */}
                <div>
                  <label
                    htmlFor="yarnImage"
                    className="mb-2 block text-sm font-medium text-chocolate"
                  >
                    Fotografía del ovillo
                  </label>

                  <input
                    id="yarnImage"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(event) =>
                      setYarnImage(event.target.files?.[0] ?? null)
                    }
                    required
                    className="w-full rounded-xl border border-sage bg-cream/40 p-3 text-sm text-chocolate file:mr-3 file:rounded-lg file:border-0 file:bg-rose file:px-3 file:py-2 file:text-white"
                  />

                  {yarnImage && (
                    <img
                      src={URL.createObjectURL(yarnImage)}
                      alt="Vista previa del ovillo"
                      className="mt-3 aspect-square w-40 rounded-xl object-cover"
                    />
                  )}
                </div>

                {/* Fotografía de textura */}
                <div>
                  <label
                    htmlFor="detailImage"
                    className="mb-2 block text-sm font-medium text-chocolate"
                  >
                    Fotografía de textura
                  </label>

                  <input
                    id="detailImage"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(event) =>
                      setDetailImage(event.target.files?.[0] ?? null)
                    }
                    required
                    className="w-full rounded-xl border border-sage bg-cream/40 p-3 text-sm text-chocolate file:mr-3 file:rounded-lg file:border-0 file:bg-rose file:px-3 file:py-2 file:text-white"
                  />

                  {detailImage && (
                    <img
                      src={URL.createObjectURL(detailImage)}
                      alt="Vista previa de textura"
                      className="mt-3 aspect-square w-40 rounded-xl object-cover"
                    />
                  )}
                </div>
              </div>

              <p className="mt-4 text-xs text-chocolate/60">
                Formatos permitidos: JPG, PNG y WEBP. Máximo 5 MB por fotografía.
              </p>

              {formMessage && (
                <p
                  role="status"
                  className="mt-5 rounded-xl bg-cream p-4 text-sm text-chocolate"
                >
                  {formMessage}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-rose px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                >
                  {saving ? "Guardando color..." : "Guardar color"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}
                  disabled={saving}
                  className="rounded-xl border border-sage px-6 py-3 font-medium text-chocolate transition hover:bg-cream disabled:opacity-50"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {formMessage && !showForm && (
            <p className="mb-5 rounded-xl bg-green-100 p-4 text-sm text-green-800">
              {formMessage}
            </p>
          )}

          {error && (
            <p className="mb-5 rounded-xl bg-red-100 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          {loading ? (
            <p className="py-12 text-center text-chocolate/60">
              Cargando productos...
            </p>
          ) : filteredColors.length === 0 ? (
            <p className="py-12 text-center text-chocolate/60">
              No hay colores registrados para esta selección.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredColors.map((color) => (
                <article
                  key={color.id}
                  className={`overflow-hidden rounded-2xl bg-white shadow-sm ${
                    !color.active ? "opacity-60" : ""
                  }`}
                >
                  {/* Fotografías */}
                  <div className="grid grid-cols-2 gap-2 p-3">
                    {color.image ? (
                      <img
                        src={color.image}
                        alt={`Ovillo color ${color.code}`}
                        className="aspect-square w-full rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex aspect-square items-center justify-center rounded-xl bg-cream text-sm text-chocolate/50">
                        Sin imagen
                      </div>
                    )}

                    {color.detailImage ? (
                      <img
                        src={color.detailImage}
                        alt={`Textura color ${color.code}`}
                        className="aspect-square w-full rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex aspect-square items-center justify-center rounded-xl bg-cream text-sm text-chocolate/50">
                        Sin imagen
                      </div>
                    )}
                  </div>

                  {/* Información */}
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-chocolate">
                        Código {color.code}
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          color.available
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {color.available ? "Disponible" : "Agotado"}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAvailability(color)}
                      disabled={updating === color.id}
                      className="mt-5 w-full rounded-xl bg-rose px-4 py-3 font-medium text-white transition hover:opacity-90 disabled:opacity-50"
                    >
                      {updating === color.id
                        ? "Guardando..."
                        : color.available
                          ? "Marcar como agotado"
                          : "Marcar como disponible"}
                    </button>

                    <button
                      onClick={() => handleVisibility(color)}
                      disabled={updating === color.id}
                      className="mt-2 w-full rounded-xl border border-sage px-4 py-3 text-sm font-medium text-chocolate transition hover:bg-cream disabled:opacity-50"
                    >
                      {color.active
                        ? "Ocultar del catálogo"
                        : "Mostrar en catálogo"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Admin;
