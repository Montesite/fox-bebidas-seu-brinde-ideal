import { Wine, Beer, GlassWater, Sparkles } from "lucide-react";
import sparklingWinesImg from "@/assets/sparkling-wines.jpg";
import beersImg from "@/assets/beers.jpg";
import spiritsWinesImg from "@/assets/spirits-wines.jpg";
import nonAlcoholicImg from "@/assets/non-alcoholic.jpg";

const Products = () => {
  const products = [
    {
      icon: Wine,
      title: "Destilados e vinhos",
      description: "Ampla variedade de destilados premium e vinhos selecionados das melhores vinícolas.",
      items: ["Whisky", "Vodka", "Rum", "Vinhos tintos e brancos", "Licores"],
      image: spiritsWinesImg,
    },
    {
      icon: Sparkles,
      title: "Espumantes",
      description: "Espumantes nacionais e importados para todas as ocasiões especiais.",
      items: ["Champagne", "Prosecco", "Espumantes nacionais", "Cava"],
      image: sparklingWinesImg,
    },
    {
      icon: Beer,
      title: "Cervejas",
      description: "As melhores marcas de cervejas nacionais e importadas.",
      items: ["Cervejas pilsen", "Cervejas artesanais", "Cervejas importadas", "Long necks"],
      image: beersImg,
    },
    {
      icon: GlassWater,
      title: "Bebidas não alcoólicas",
      description: "Completa linha de bebidas não alcoólicas para toda a família.",
      items: ["Águas", "Sucos", "Refrigerantes", "Energéticos"],
      image: nonAlcoholicImg,
    },
  ];

  return (
    <section id="produtos" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-gold mb-4 sm:mb-6">
            Nossos produtos
          </h2>
          <p className="font-body text-sm sm:text-base lg:text-lg text-foreground/70 max-w-2xl mx-auto px-2">
            Trabalhamos com as melhores marcas do mercado de bebidas, oferecendo qualidade e variedade para nossos clientes.
          </p>
          <div className="w-16 sm:w-20 lg:w-24 h-1 bg-gradient-gold mx-auto rounded-full mt-4 sm:mt-6" />
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div
              key={product.title}
              className="group bg-card rounded-xl sm:rounded-2xl shadow-card border border-border hover:border-primary/40 transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Image */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>
              
              <div className="p-5 sm:p-6 lg:p-8">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                  {/* Icon */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg sm:rounded-xl bg-gradient-gold flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <product.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-foreground mb-2 sm:mb-3">
                      {product.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-foreground/70 mb-3 sm:mb-4">
                      {product.description}
                    </p>
                    
                    {/* Items */}
                    <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                      {product.items.map((item) => (
                        <li
                          key={item}
                          className="font-body text-xs sm:text-sm px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10 sm:mt-12 lg:mt-16">
          <p className="font-body text-sm sm:text-base text-foreground/60 mb-4 sm:mb-6">
            Interessado em nossos produtos? Entre em contato conosco!
          </p>
          <a
            href="#contato"
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 font-body font-semibold text-sm sm:text-base text-primary-foreground bg-gradient-gold rounded-lg hover-gold-glow transition-all duration-300 hover:scale-105"
          >
            Solicitar orçamento
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
