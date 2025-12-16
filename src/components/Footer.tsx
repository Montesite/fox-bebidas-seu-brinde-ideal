import { Instagram, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-8 sm:py-10 lg:py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8">
          {/* Logo & Brand */}
          <div className="flex items-center gap-2 sm:gap-3">
            <img
              src="/logo-fox.png"
              alt="Fox Bebidas"
              className="h-10 sm:h-12 w-auto"
            />
            <span className="font-display text-lg sm:text-xl font-semibold text-gradient-gold">
              Fox Bebidas
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="https://instagram.com/dfoxbwbidas"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="Instagram da Fox Bebidas"
            >
              <Instagram size={18} className="sm:w-5 sm:h-5" />
            </a>
            <a
              href="mailto:claytoribeiro@yahoo.com.br"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="E-mail da Fox Bebidas"
            >
              <Mail size={18} className="sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-border my-6 sm:my-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="font-body text-xs sm:text-sm text-foreground/50">
            © {currentYear} Fox Bebidas. Todos os direitos reservados.
          </p>
          <p className="font-body text-[10px] sm:text-xs text-foreground/40 mt-1 sm:mt-2">
            CNPJ: 51.867.286/0002-29
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;