import { Wine, Beer, GlassWater, Sparkles } from "lucide-react";

const Products = () => {
  const products = [
    {
      icon: Wine,
      title: "Destilados e vinhos",
      description: "Ampla variedade de destilados premium e vinhos selecionados das melhores vinícolas.",
      items: ["Whisky", "Vodka", "Rum", "Vinhos tintos e brancos", "Licores"],
    },
    {
      icon: Sparkles,
      title: "Espumantes",
      description: "Espumantes nacionais e importados para todas as ocasiões especiais.",
      items: ["Champagne", "Prosecco", "Espumantes nacionais", "Cava"],
    },
    {
      icon: Beer,
      title: "Cervejas",
      description: "As melhores marcas de cervejas nacionais e importadas.",
      items: ["Cervejas pilsen", "Cervejas artesanais", "Cervejas importadas", "Long necks"],
    },
    {
      icon: GlassWater,
      title: "Bebidas não alcoólicas",
      description: "Completa linha de bebidas não alcoólicas para toda a família.",
      items: ["Águas", "Sucos", "Refrigerantes", "Energéticos"],
    },
  ];

  return (
    <section id="produtos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-6">
            Nossos produtos
          </h2>
          <p className="font-body text-lg text-foreground/70 max-w-2xl mx-auto">
            Trabalhamos com as melhores marcas do mercado de bebidas, oferecendo qualidade e variedade para nossos clientes.
          </p>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mt-6" />
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <div
              key={product.title}
              className="group bg-card rounded-2xl p-8 shadow-card border border-border hover:border-primary/40 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-gradient-gold flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <product.icon className="w-8 h-8 text-primary-foreground" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                    {product.title}
                  </h3>
                  <p className="font-body text-foreground/70 mb-4">
                    {product.description}
                  </p>
                  
                  {/* Items */}
                  <ul className="flex flex-wrap gap-2">
                    {product.items.map((item) => (
                      <li
                        key={item}
                        className="font-body text-sm px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="font-body text-foreground/60 mb-6">
            Interessado em nossos produtos? Entre em contato conosco!
          </p>
          <a
            href="#contato"
            className="inline-flex items-center justify-center px-8 py-4 font-body font-semibold text-primary-foreground bg-gradient-gold rounded-lg hover-gold-glow transition-all duration-300 hover:scale-105"
          >
            Solicitar orçamento
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;