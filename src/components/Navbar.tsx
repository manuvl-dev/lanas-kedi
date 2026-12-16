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

  const searchMenuRef = useRef<HTMLElement>(null);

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
      <header
        ref={searchMenuRef}
        className="w-full border-b border-cream/40 bg-rose"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3 md:grid md:h-22 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-10 md:px-6">

          {/* Logo */}
          <div className="flex shrink-0 justify-start">
            <a href="/" className="flex items-center">
              <img
                src="/logo2.png"
                alt="Lanas Kedi"
                className="h-21 w-21 -translate-y-1 object-contain md:h-34 md:w-34 md:-translate-y-8"
              />
            </a>
          </div>

          {/* Navegación escritorio */}
          <nav className="hidden items-center justify-center gap-12 pt-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative whitespace-nowrap text-xl font-semibold text-cream transition-colors duration-200 hover:text-pink-light after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-cream after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}

            {/* Buscar escritorio */}
            <div className="relative">
              <button
                type="button"
                onClick={toggleSearchMenu}
                className="relative flex items-center gap-2 text-xl font-semibold text-cream transition-colors duration-200 hover:text-pink-light after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-cream after:transition-all after:duration-300 hover:after:w-full"
                aria-expanded={isSearchOpen}
              >
                Buscar

                <svg
                  className={`h-3.5 w-3.5 transition-transform duration-300 ease-in-out ${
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

                  {/* Categorías */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={toggleCategoryMenu}
                      className="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-[#30251C] transition-colors hover:bg-rose hover:text-cream"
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
                              className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-[#30251C] transition-colors hover:bg-rose hover:text-cream"
                            >
                              {category}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Marcas */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={toggleBrandMenu}
                      className="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-[#30251C] transition-colors hover:bg-rose hover:text-cream"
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
                              className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-[#30251C] transition-colors hover:bg-rose hover:text-cream"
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

          {/* Navegación móvil */}
          <nav className="flex min-w-0 items-center justify-end gap-4 md:hidden">

            <a
              href="#catalogo"
              className="whitespace-nowrap text-base font-semibold text-cream transition-opacity hover:opacity-75"
            >
              Catálogo
            </a>

            {/* Buscar móvil */}
            <div className="relative">
              <button
                type="button"
                onClick={toggleSearchMenu}
                className="flex items-center gap-1 whitespace-nowrap text-base font-semibold text-cream transition-opacity hover:opacity-75"
                aria-expanded={isSearchOpen}
              >
                Buscar

                <svg
                  className={`h-3 w-3 transition-transform duration-300 ${
                    isSearchOpen ? "rotate-180" : "rotate-0"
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
                <div className="absolute right-0 top-full z-50 mt-3 w-52 rounded-xl border border-chocolate/10 bg-cream p-2 shadow-lg">

                  {/* Categorías móvil */}
                  <button
                    type="button"
                    onClick={toggleCategoryMenu}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-semibold text-[#30251C] hover:bg-rose hover:text-cream"
                    aria-expanded={isCategoryOpen}
                  >
                    Categoría

                    <svg
                      className={`h-4 w-4 transition-transform ${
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

                  {isCategoryOpen && (
                    <div className="ml-3 border-l border-rose/30 pl-2">
                      {categories.map((category) => {
                        const categoryId = `categoria-${category
                          .toLowerCase()
                          .replaceAll(" ", "-")}`;

                        return (
                          <a
                            key={category}
                            href={`#${categoryId}`}
                            onClick={closeMenus}
                            className="block rounded-lg px-3 py-2 text-sm text-[#30251C] hover:bg-rose hover:text-cream"
                          >
                            {category}
                          </a>
                        );
                      })}
                    </div>
                  )}

                  {/* Marcas móvil */}
                  <button
                    type="button"
                    onClick={toggleBrandMenu}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-semibold text-[#30251C] hover:bg-rose hover:text-cream"
                    aria-expanded={isBrandOpen}
                  >
                    Marca

                    <svg
                      className={`h-4 w-4 transition-transform ${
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

                  {isBrandOpen && (
                    <div className="ml-3 border-l border-rose/30 pl-2">
                      {brands.map((brand) => {
                        const brandId = `marca-${brand
                          .toLowerCase()
                          .replaceAll(" ", "-")}`;

                        return (
                          <a
                            key={brand}
                            href={`#${brandId}`}
                            onClick={closeMenus}
                            className="block rounded-lg px-3 py-2 text-sm text-[#30251C] hover:bg-rose hover:text-cream"
                          >
                            {brand}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Redes sociales móvil */}
            <div className="ml-4 flex items-center gap-3 text-cream">

              {/* WhatsApp */}
              <a
                href="https://wa.me/56937077412"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-opacity hover:opacity-70"
              >
                <FaWhatsapp size={21} />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/lanas.kedi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-opacity hover:opacity-70"
              >
                <FaInstagram size={21} />
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@lanas.kedi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="transition-opacity hover:opacity-70"
              >
                <FaTiktok size={21} />
              </a>
            </div> 

          </nav>

          {/* Redes sociales escritorio */}
          <div className="hidden items-center justify-end gap-6 pt-6 pr-0 -mr-16 text-cream md:flex">
            <a
              href="https://wa.me/56937077412"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex items-center gap-1.5 transition-opacity duration-300 hover:opacity-70"
            >
              <FaWhatsapp size={23} />
              <span className="text-[16px] font-semibold">WhatsApp</span>
            </a>

            <a
              href="https://www.instagram.com/lanas.kedi/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center gap-1.5 transition-opacity duration-300 hover:opacity-70"
            >
              <FaInstagram size={23} />
              <span className="text-[16px] font-semibold">Instagram</span>
            </a>

            <a
              href="https://www.facebook.com/p/Lanas-Kedi-61592727506012/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex items-center gap-1.5 transition-opacity duration-300 hover:opacity-70"
            >
              <FaFacebook size={23} />
              <span className="text-[16px] font-semibold">Facebook</span>
            </a>

            <a
              href="https://www.tiktok.com/@lanas.kedi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex items-center gap-1.5 transition-opacity duration-300 hover:opacity-70"
            >
              <FaTiktok size={23} />
              <span className="text-[16px] font-semibold">TikTok</span>
            </a>
          </div>

        </div>
      </header>
    </>
  );
}

export default Navbar;