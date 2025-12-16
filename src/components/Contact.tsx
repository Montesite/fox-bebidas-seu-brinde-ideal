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
    <section id="contato" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-6">
            Entre em contato
          </h2>
          <p className="font-body text-lg text-foreground/70 max-w-2xl mx-auto">
            Estamos prontos para atender você e oferecer as melhores soluções em distribuição de bebidas.
          </p>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mt-6" />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="bg-card rounded-xl p-6 shadow-card border border-border hover:border-primary/40 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-medium text-foreground/60 mb-1">
                      {info.title}
                    </h3>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="font-body text-foreground hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="font-body text-foreground">{info.value}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CNPJ */}
          <div className="text-center bg-card rounded-xl p-6 shadow-card border border-border">
            <p className="font-body text-sm text-foreground/60 mb-1">CNPJ</p>
            <p className="font-body text-lg text-foreground">51.867.286/0002-29</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;