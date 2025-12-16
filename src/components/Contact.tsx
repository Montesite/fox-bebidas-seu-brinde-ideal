import { Mail, MapPin, Clock, Instagram, Phone } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "E-mail",
      value: "claytoribeiro@yahoo.com.br",
      href: "mailto:claytoribeiro@yahoo.com.br",
    },
    {
      icon: MapPin,
      title: "Endereço",
      value: "Rua Girassóis, 11",
      href: null,
    },
    {
      icon: Clock,
      title: "Horário de funcionamento",
      value: "Segunda a sexta, 08:00 às 17:00",
      href: null,
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: "@dfoxbwbidas",
      href: "https://instagram.com/dfoxbwbidas",
    },
  ];

  return (
    <section id="contato" className="py-16 sm:py-20 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-gold mb-4 sm:mb-6">
            Entre em contato
          </h2>
          <p className="font-body text-sm sm:text-base lg:text-lg text-foreground/70 max-w-2xl mx-auto px-2">
            Estamos prontos para atender você e oferecer as melhores soluções em distribuição de bebidas.
          </p>
          <div className="w-16 sm:w-20 lg:w-24 h-1 bg-gradient-gold mx-auto rounded-full mt-4 sm:mt-6" />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="bg-card rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-card border border-border hover:border-primary/40 transition-all duration-300"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xs sm:text-sm font-medium text-foreground/60 mb-1">
                      {info.title}
                    </h3>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="font-body text-sm sm:text-base text-foreground hover:text-primary transition-colors break-all"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="font-body text-sm sm:text-base text-foreground">{info.value}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CNPJ */}
          <div className="text-center bg-card rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-card border border-border">
            <p className="font-body text-xs sm:text-sm text-foreground/60 mb-1">CNPJ</p>
            <p className="font-body text-base sm:text-lg text-foreground">51.867.286/0002-29</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;