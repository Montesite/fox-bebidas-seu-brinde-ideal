import { Target, Eye, Heart, Award, Users, TrendingUp } from "lucide-react";

const About = () => {
  const values = [
    { icon: Award, title: "Qualidade", description: "Compromisso com a excelência em todos os nossos produtos e serviços." },
    { icon: TrendingUp, title: "Inovação", description: "Buscar constantemente novas oportunidades e soluções para atender as necessidades do mercado." },
    { icon: Heart, title: "Responsabilidade", description: "Agir com ética e transparência em todas as nossas ações." },
    { icon: Users, title: "Trabalho em equipe", description: "Valorizar e promover um ambiente de trabalho colaborativo e respeitoso." },
  ];

  return (
    <section id="sobre" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-6">
            Sobre a Fox Bebidas
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full" />
        </div>

        {/* História */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-card border border-border">
            <h3 className="font-display text-2xl font-semibold text-primary mb-6">
              Nossa história
            </h3>
            <p className="font-body text-foreground/80 leading-relaxed text-lg">
              Surgiu a distribuição Fox com a parceria de grandes empresas do ramo de bebidas. 
              Hoje estamos nas principais redes de supermercados e atacadistas, consolidando nossa 
              presença no mercado brasileiro e oferecendo produtos de qualidade para nossos clientes.
            </p>
          </div>
        </div>

        {/* Missão, Visão */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Missão */}
          <div className="bg-card rounded-2xl p-8 shadow-card border border-border hover:border-primary/40 transition-colors duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground">
                Missão
              </h3>
            </div>
            <p className="font-body text-foreground/70 leading-relaxed">
              Oferecer soluções em bebidas de alta qualidade, com foco em satisfação do cliente, 
              inovação e responsabilidade, promovendo o crescimento sustentável da empresa e de nossos parceiros.
            </p>
          </div>

          {/* Visão */}
          <div className="bg-card rounded-2xl p-8 shadow-card border border-border hover:border-primary/40 transition-colors duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground">
                Visão
              </h3>
            </div>
            <p className="font-body text-foreground/70 leading-relaxed">
              Ser a líder em distribuição de bebidas no mercado, reconhecida pela excelência em 
              qualidade, serviço e inovação, contribuindo para o sucesso dos nossos clientes e parceiros.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div>
          <h3 className="font-display text-3xl font-bold text-center text-foreground mb-12">
            Nossos valores
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-card rounded-xl p-6 shadow-card border border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h4>
                <p className="font-body text-sm text-foreground/60">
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