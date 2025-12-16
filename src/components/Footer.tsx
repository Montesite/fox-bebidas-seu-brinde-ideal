import { Instagram, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/logo-fox.png"
              alt="Fox Bebidas"
              className="h-12 w-auto"
            />
            <span className="font-display text-xl font-semibold text-gradient-gold">
              Fox Bebidas
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/dfoxbwbidas"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="Instagram da Fox Bebidas"
            >
              <Instagram size={20} />
            </a>
            <a
              href="mailto:claytoribeiro@yahoo.com.br"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="E-mail da Fox Bebidas"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-border my-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="font-body text-sm text-foreground/50">
            © {currentYear} Fox Bebidas. Todos os direitos reservados.
          </p>
          <p className="font-body text-xs text-foreground/40 mt-2">
            CNPJ: 51.867.286/0002-29
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;