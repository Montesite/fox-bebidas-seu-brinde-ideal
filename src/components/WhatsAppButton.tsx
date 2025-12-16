import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  // Número do WhatsApp - ajuste conforme necessário
  const phoneNumber = "5500000000000"; // Substituir pelo número correto
  const message = encodeURIComponent("Olá! Gostaria de mais informações sobre os produtos da Fox Bebidas.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300"
      aria-label="Entrar em contato pelo WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" fill="white" />
    </a>
  );
};

export default WhatsAppButton;