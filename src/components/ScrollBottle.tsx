import { useScrollProgress } from '@/hooks/useScrollProgress';

const ScrollBottle = () => {
  const scrollProgress = useScrollProgress();
  const liquidLevel = 1 - scrollProgress; // 1 = full, 0 = empty

  const phoneNumber = "5500000000000";
  const message = encodeURIComponent("Olá! Gostaria de mais informações sobre os produtos da Fox Bebidas.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-6 bottom-6 z-50 block hover:scale-105 transition-transform duration-300"
      aria-label="Entrar em contato pelo WhatsApp"
    >
      <div className="relative w-16 h-44">
        <svg
          viewBox="0 0 50 140"
          className="w-full h-full drop-shadow-lg"
          style={{ filter: 'drop-shadow(0 0 10px hsl(var(--primary) / 0.3))' }}
        >
          {/* Bottle outline */}
          <defs>
            <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
            </linearGradient>
            <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--foreground) / 0.1)" />
              <stop offset="50%" stopColor="hsl(var(--foreground) / 0.05)" />
              <stop offset="100%" stopColor="hsl(var(--foreground) / 0.1)" />
            </linearGradient>
            <clipPath id="bottleClip">
              {/* Bottle shape for clipping liquid */}
              <path d="M20 0 L30 0 L30 15 L35 25 L38 35 L38 130 Q38 135 33 135 L17 135 Q12 135 12 130 L12 35 L15 25 L20 15 Z" />
            </clipPath>
          </defs>

          {/* Glass bottle background */}
          <path
            d="M20 0 L30 0 L30 15 L35 25 L38 35 L38 130 Q38 135 33 135 L17 135 Q12 135 12 130 L12 35 L15 25 L20 15 Z"
            fill="url(#glassGradient)"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
          />

          {/* Liquid with dynamic height */}
          <g clipPath="url(#bottleClip)">
            <rect
              x="12"
              y={35 + (100 * (1 - liquidLevel))}
              width="26"
              height={100 * liquidLevel}
              fill="url(#liquidGradient)"
              className="transition-all duration-300 ease-out"
            />
            
            {/* Liquid surface wave effect */}
            {liquidLevel > 0.05 && (
              <ellipse
                cx="25"
                cy={35 + (100 * (1 - liquidLevel))}
                rx="12"
                ry="3"
                fill="hsl(var(--primary))"
                opacity="0.8"
                className="transition-all duration-300 ease-out"
              />
            )}
          </g>

          {/* WhatsApp Label */}
          <rect
            x="14"
            y="55"
            width="22"
            height="28"
            rx="3"
            fill="#25D366"
          />
          
          {/* WhatsApp Icon */}
          <g transform="translate(17, 60)">
            <path
              d="M8 0C3.58 0 0 3.58 0 8c0 1.42.37 2.75 1.02 3.9L0 16l4.2-1.1c1.1.6 2.36.94 3.8.94 4.42 0 8-3.58 8-8s-3.58-8-8-8zm4.54 11.34c-.19.54-.96.98-1.34 1.04-.37.06-.84.09-1.36-.08-.32-.1-.73-.24-1.25-.48-2.18-.98-3.6-3.18-3.7-3.33-.1-.14-.86-1.14-.86-2.18 0-1.04.55-1.55.74-1.76.19-.21.42-.26.56-.26h.4c.13 0 .3-.02.47.36.18.4.62 1.52.68 1.63.06.1.1.23.02.37-.08.14-.12.23-.24.35-.12.12-.25.27-.36.36-.12.1-.24.2-.1.4.14.2.62.98 1.32 1.58.9.78 1.66 1.02 1.9 1.14.24.1.38.09.52-.06.14-.14.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.38.65 1.62.77.24.12.4.18.46.28.06.1.06.56-.12 1.1z"
              fill="white"
            />
          </g>

          {/* Glass reflection */}
          <path
            d="M16 40 L16 125 Q16 128 18 128"
            fill="none"
            stroke="hsl(var(--foreground) / 0.2)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Bubbles when liquid is present */}
          {liquidLevel > 0.2 && (
            <g className="animate-pulse">
              <circle cx="20" cy={110 - (40 * liquidLevel)} r="1.5" fill="hsl(var(--primary-glow) / 0.6)" />
              <circle cx="28" cy={120 - (50 * liquidLevel)} r="1" fill="hsl(var(--primary-glow) / 0.5)" />
              <circle cx="24" cy={105 - (30 * liquidLevel)} r="1.2" fill="hsl(var(--primary-glow) / 0.4)" />
            </g>
          )}
        </svg>
      </div>
    </a>
  );
};

export default ScrollBottle;
