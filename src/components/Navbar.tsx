
import { useState, useEffect, useRef } from "react";

import {
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaFacebook,
} from "react-icons/fa6";

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Catálogo", href: "#catalogo" },
];

const categories = [
  "Lanas",
  "Lanas de Bebé",
  "Hilos Acrílicos",
  "Algodones",
];

const brands = [
  "Dora",
  "Favori",
  "Atlas",
  "Atlas Sport",
  "Super Bebé",
  "Bebé Favori",
  "Freetime",
  "Margarita",
  "Ukryl Perle",
  "Madame Cotton",
];

function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isBrandOpen, setIsBrandOpen] = useState(false);

  const searchMenuRef = useRef<HTMLDivElement>(null);

  // Cerrar todos los menús al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchMenuRef.current &&
        !searchMenuRef.current.contains(event.target as Node)
      ) {
        closeMenus();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Abrir o cerrar el menú principal
  function toggleSearchMenu() {
    setIsSearchOpen((previous) => !previous);
    setIsCategoryOpen(false);
    setIsBrandOpen(false);
  }

  // Cerrar todos los menús
  function closeMenus() {
    setIsSearchOpen(false);
    setIsCategoryOpen(false);
    setIsBrandOpen(false);
  }

  // Alternar submenú de categorías
  function toggleCategoryMenu() {
    setIsCategoryOpen((previous) => !previous);
    setIsBrandOpen(false);
  }

  // Alternar submenú de marcas
  function toggleBrandMenu() {
    setIsBrandOpen((previous) => !previous);
    setIsCategoryOpen(false);
  }

return (
  <>
    {/* Franja superior */}
    <div className="h-3 w-full bg-rose" />

    {/* Navbar */}
    <header className="w-full border-b border-chocolate/10">
      <div className="mx-auto flex h-28 max-w-7xl items-start justify-between px-6 md:grid md:grid-cols-[auto_1fr_auto] md:gap-8">

        {/* Logo superior izquierdo */}
        <div className="flex justify-start">
          <a href="/" className="flex items-center">
            <img
              src="/logo.webp"
              alt="Lanas Kedi"
              className="h-28 w-28 object-contain md:h-40 md:w-40"
            />
          </a>
        </div>

        {/* Navegación central */}
        <nav className="hidden items-center justify-center gap-8 pt-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap rounded-full bg-rose px-5 py-2 text-base font-semibold text-white transition-all hover:bg-chocolate"
            >
              {link.name}
            </a>
          ))}

          {/* Menú desplegable Buscar */}
          <div className="relative" ref={searchMenuRef}>
            <button
              type="button"
              onClick={toggleSearchMenu}
              className="flex items-center gap-2 rounded-full bg-rose px-5 py-2 text-base font-semibold text-white transition-all hover:bg-chocolate"
              aria-expanded={isSearchOpen}
            >
              Buscar

              <svg
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isSearchOpen ? "rotate-90" : "-rotate-90"
                }`}
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="m5 7 5 5 5-5" />
              </svg>
            </button>

            {isSearchOpen && (
              <div className="absolute left-full top-1/2 z-50 ml-4 w-44 -translate-y-1/2 overflow-visible rounded-xl border border-chocolate/10 bg-cream p-2 shadow-lg">

                {/* Opción Categoría */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={toggleCategoryMenu}
                    className="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-[#30251C] transition-colors hover:bg-sage hover:text-[#5A3540]"
                    aria-expanded={isCategoryOpen}
                  >
                    Categoría

                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isCategoryOpen ? "rotate-90" : ""
                      }`}
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="m7 5 5 5-5 5" />
                    </svg>
                  </button>

                  {/* Submenú lateral de categorías */}
                  {isCategoryOpen && (
                    <div className="absolute left-full top-0 z-50 ml-3 w-48 rounded-xl border border-chocolate/10 bg-cream p-2 shadow-lg">
                      {categories.map((category) => {
                        const categoryId = `categoria-${category
                          .toLowerCase()
                          .replaceAll(" ", "-")}`;

                        return (
                          <a
                            key={category}
                            href={`#${categoryId}`}
                            onClick={closeMenus}
                            className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-[#30251C] transition-colors hover:bg-sage hover:text-[#5A3540]"
                          >
                            {category}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Opción Marca */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={toggleBrandMenu}
                    className="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-[#30251C] transition-colors hover:bg-sage hover:text-[#5A3540]"
                    aria-expanded={isBrandOpen}
                  >
                    Marca

                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isBrandOpen ? "rotate-90" : ""
                      }`}
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="m7 5 5 5-5 5" />
                    </svg>
                  </button>

                  {/* Submenú lateral de marcas */}
                  {isBrandOpen && (
                    <div className="absolute left-full top-0 z-50 ml-3 w-48 rounded-xl border border-chocolate/10 bg-cream p-2 shadow-lg">
                      {brands.map((brand) => {
                        const brandId = `marca-${brand
                          .toLowerCase()
                          .replaceAll(" ", "-")}`;

                        return (
                          <a
                            key={brand}
                            href={`#${brandId}`}
                            onClick={closeMenus}
                            className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-[#30251C] transition-colors hover:bg-sage hover:text-[#5A3540]"
                          >
                            {brand}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Redes sociales superior derecho */}
        <div className="flex items-center justify-end gap-4 pt-10 text-rose">
          <a
            href="#"
            aria-label="WhatsApp"
            className="transition-opacity hover:opacity-75"
          >
            <FaWhatsapp size={30} />
          </a>

          <a
            href="https://www.instagram.com/lanas.kedi/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="transition-opacity hover:opacity-75"
          >
            <FaInstagram size={30} />
          </a>

          <a
            href="https://www.facebook.com/p/Lanas-Kedi-61592727506012/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="transition-opacity hover:opacity-75"
          >
            <FaFacebook size={30} />
          </a>

          <a
            href="https://www.tiktok.com/@lanas.kedi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="transition-opacity hover:opacity-75"
          >
            <FaTiktok size={30} />
          </a>
        </div>

     </div>
    </header>
  </>
);
}
export default Navbar;
