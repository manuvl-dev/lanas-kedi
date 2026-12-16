
import {
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaFacebook,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-chocolate text-cream">
      <div className="mx-auto max-w-7xl px-6 py-4">

        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">

          {/* Identidad de la tienda */}
          <div className="flex items-center gap-4">
            <img
              src="/logo.webp"
              alt="Lanas Kedi"
              className="h-18 w-18 rounded-full bg-cream object-contain"
            />

            <div>
              <h2 className="text-2xl font-semibold text-pink-light">
                Lanas Kedi
              </h2>

              <p className="text-xs text-cream/80">
                Lanas que abrigan, ideas que crean
              </p>
            </div>
          </div>

          {/* Redes sociales */}
          <div className="flex flex-col items-center gap-3 sm:items-end">
            <h3 className="text-sm font-semibold text-pink-light">
              Síguenos
            </h3>

            <div className="flex items-center gap-5">
              <a
                href="https://www.instagram.com/lanas.kedi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-pink-light"
              >
                <FaInstagram size={23} />
              </a>

              <a
                href="https://www.facebook.com/p/Lanas-Kedi-61592727506012/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-pink-light"
              >
                <FaFacebook size={23} />
              </a>

              <a
                href="https://www.tiktok.com/@lanas.kedi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="transition-colors hover:text-pink-light"
              >
                <FaTiktok size={23} />
              </a>

              <a
                href="https://wa.me/56937077412"
                aria-label="WhatsApp"
                className="transition-colors hover:text-pink-light"
              >
                <FaWhatsapp size={23} />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-5 border-t border-cream/20 pt-4 text-center">
          <p className="text-xs text-cream/70">
            © {new Date().getFullYear()} Lanas Kedi.
            Todos los derechos reservados.
          </p>

          <p className="mt-1 text-xs text-pink-light">
            Hecho con ♥
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
