import { FileText, ExternalLink } from "lucide-react";

const Catalog = () => {
  const catalogs = [
    {
      title: "Catálogo de Produtos 1",
      description: "Confira nossa linha completa de bebidas e destilados",
      link: "https://drive.google.com/file/d/1RVgr7o1bAi-q9MH5jeQ4jaMGujkDqdNx/view?usp=sharing",
    },
    {
      title: "Catálogo de Produtos 2",
      description: "Veja nossa seleção especial de vinhos e espumantes",
      link: "https://drive.google.com/file/d/1FdFIy86XYoyR-F65NgCHm2IZ3aYIoufC/view?usp=sharing",
    },
  ];

  return (
    <section id="catalogo" className="py-16 sm:py-20 lg:py-24 bg-card/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-gold mb-4 sm:mb-6">
            Nosso Catálogo
          </h2>
          <p className="font-body text-sm sm:text-base lg:text-lg text-foreground/70 max-w-2xl mx-auto px-2">
            Acesse nossos catálogos completos e conheça toda a variedade de produtos que oferecemos.
          </p>
          <div className="w-16 sm:w-20 lg:w-24 h-1 bg-gradient-gold mx-auto rounded-full mt-4 sm:mt-6" />
        </div>

        {/* Catalog Cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {catalogs.map((catalog, index) => (
            <a
              key={index}
              href={catalog.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-xl sm:rounded-2xl shadow-card border border-border hover:border-primary/40 transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 p-6 sm:p-8 flex flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-gold flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <FileText className="w-8 h-8 sm:w-10 sm:h-10 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-foreground mb-2 sm:mb-3">
                {catalog.title}
              </h3>
              <p className="font-body text-sm sm:text-base text-foreground/70 mb-4 sm:mb-6">
                {catalog.description}
              </p>

              {/* CTA */}
              <span className="inline-flex items-center gap-2 font-body font-semibold text-sm sm:text-base text-primary group-hover:text-primary/80 transition-colors">
                Acessar catálogo
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;
