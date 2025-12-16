import { Target, Eye, Heart, Award, Users, TrendingUp } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";

const About = () => {
  const values = [
    { icon: Award, title: "Qualidade", description: "Compromisso com a excelência em todos os nossos produtos e serviços." },
    { icon: TrendingUp, title: "Inovação", description: "Buscar constantemente novas oportunidades e soluções para atender as necessidades do mercado." },
    { icon: Heart, title: "Responsabilidade", description: "Agir com ética e transparência em todas as nossas ações." },
    { icon: Users, title: "Trabalho em equipe", description: "Valorizar e promover um ambiente de trabalho colaborativo e respeitoso." },
  ];

  return (
    <section id="sobre" className="py-16 sm:py-20 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-gold mb-4 sm:mb-6">
            Sobre a Fox Bebidas
          </h2>
          <div className="w-16 sm:w-20 lg:w-24 h-1 bg-gradient-gold mx-auto rounded-full" />
        </div>

        {/* História com Imagem */}
        <div className="max-w-5xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <div className="bg-card rounded-xl sm:rounded-2xl shadow-card border border-border overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Imagem */}
              <div className="relative h-48 sm:h-64 md:h-full min-h-[200px]">
                <img 
                  src={aboutImage} 
                  alt="Coleção de vinhos e destilados premium da Fox Bebidas"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20 md:to-transparent" />
              </div>
              
              {/* Conteúdo */}
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-primary mb-4 sm:mb-6">
                  Nossa história
                </h3>
                <p className="font-body text-sm sm:text-base lg:text-lg text-foreground/80 leading-relaxed">
                  Surgiu a distribuição Fox com a parceria de grandes empresas do ramo de bebidas. 
                  Hoje estamos nas principais redes de supermercados e atacadistas, consolidando nossa 
                  presença no mercado brasileiro e oferecendo produtos de qualidade para nossos clientes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Missão, Visão */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20">
          {/* Missão */}
          <div className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-card border border-border hover:border-primary/40 transition-colors duration-300">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-primary" />
              </div>
              <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-foreground">
                Missão
              </h3>
            </div>
            <p className="font-body text-sm sm:text-base text-foreground/70 leading-relaxed">
              Oferecer soluções em bebidas de alta qualidade, com foco em satisfação do cliente, 
              inovação e responsabilidade, promovendo o crescimento sustentável da empresa e de nossos parceiros.
            </p>
          </div>

          {/* Visão */}
          <div className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-card border border-border hover:border-primary/40 transition-colors duration-300">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center">
                <Eye className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-primary" />
              </div>
              <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-foreground">
                Visão
              </h3>
            </div>
            <p className="font-body text-sm sm:text-base text-foreground/70 leading-relaxed">
              Ser a líder em distribuição de bebidas no mercado, reconhecida pela excelência em 
              qualidade, serviço e inovação, contribuindo para o sucesso dos nossos clientes e parceiros.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div>
          <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-center text-foreground mb-8 sm:mb-10 lg:mb-12">
            Nossos valores
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-card rounded-lg sm:rounded-xl p-5 sm:p-6 shadow-card border border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <h4 className="font-display text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">
                  {value.title}
                </h4>
                <p className="font-body text-xs sm:text-sm text-foreground/60">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
