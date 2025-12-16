import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 overflow-hidden px-4"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-background/85" />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] rounded-full bg-primary/10 blur-[100px]" />

      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-6 sm:mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <img
              src="/logo-fox.png"
              alt="Fox Bebidas - Distribuição de bebidas de qualidade"
              className="mx-auto h-32 sm:h-40 md:h-48 lg:h-64 w-auto animate-float"
            />
          </div>

          {/* H1 - Nome da Empresa */}
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-gradient-gold mb-4 sm:mb-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Fox Bebidas
          </h1>

          {/* H2 - Descrição */}
          <h2 className="font-body text-base sm:text-lg md:text-xl lg:text-2xl text-foreground/80 mb-6 sm:mb-8 max-w-2xl mx-auto animate-fade-in px-2" style={{ animationDelay: '0.5s' }}>
            Excelência em distribuição de bebidas, com parceria das melhores marcas do mercado
          </h2>

          {/* Slogan */}
          <p className="font-body text-sm sm:text-base md:text-lg text-primary mb-8 sm:mb-12 animate-fade-in" style={{ animationDelay: '0.7s' }}>
            Fox Bebidas - Qualidade que você pode confiar
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in px-4 sm:px-0" style={{ animationDelay: '0.9s' }}>
            <a
              href="#produtos"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 font-body font-semibold text-sm sm:text-base text-primary-foreground bg-gradient-gold rounded-lg hover-gold-glow transition-all duration-300 hover:scale-105"
            >
              Conheça nossos produtos
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 font-body font-semibold text-sm sm:text-base text-foreground border-2 border-primary/60 rounded-lg hover:bg-primary/10 transition-all duration-300"
            >
              Entre em contato
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
