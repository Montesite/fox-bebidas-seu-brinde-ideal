import { useScrollProgress } from '@/hooks/useScrollProgress';

const ScrollBottle = () => {
  const scrollProgress = useScrollProgress();
  const liquidLevel = 1 - scrollProgress; // 1 = full, 0 = empty

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <div className="relative w-12 h-32">
        <svg
          viewBox="0 0 50 130"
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
              <path d="M20 0 L30 0 L30 15 L35 25 L38 35 L38 120 Q38 125 33 125 L17 125 Q12 125 12 120 L12 35 L15 25 L20 15 Z" />
            </clipPath>
          </defs>

          {/* Glass bottle background */}
          <path
            d="M20 0 L30 0 L30 15 L35 25 L38 35 L38 120 Q38 125 33 125 L17 125 Q12 125 12 120 L12 35 L15 25 L20 15 Z"
            fill="url(#glassGradient)"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
          />

          {/* Liquid with dynamic height */}
          <g clipPath="url(#bottleClip)">
            <rect
              x="12"
              y={35 + (90 * (1 - liquidLevel))}
              width="26"
              height={90 * liquidLevel}
              fill="url(#liquidGradient)"
              className="transition-all duration-300 ease-out"
            />
            
            {/* Liquid surface wave effect */}
            {liquidLevel > 0.05 && (
              <ellipse
                cx="25"
                cy={35 + (90 * (1 - liquidLevel))}
                rx="12"
                ry="3"
                fill="hsl(var(--primary))"
                opacity="0.8"
                className="transition-all duration-300 ease-out"
              />
            )}
          </g>

          {/* Glass reflection */}
          <path
            d="M16 40 L16 115 Q16 118 18 118"
            fill="none"
            stroke="hsl(var(--foreground) / 0.2)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Bubbles when liquid is present */}
          {liquidLevel > 0.2 && (
            <g className="animate-pulse">
              <circle cx="20" cy={100 - (40 * liquidLevel)} r="1.5" fill="hsl(var(--primary-glow) / 0.6)" />
              <circle cx="28" cy={110 - (50 * liquidLevel)} r="1" fill="hsl(var(--primary-glow) / 0.5)" />
              <circle cx="24" cy={95 - (30 * liquidLevel)} r="1.2" fill="hsl(var(--primary-glow) / 0.4)" />
            </g>
          )}
        </svg>

        {/* Percentage indicator */}
        <div className="absolute -left-8 top-1/2 -translate-y-1/2 text-xs font-medium text-primary/70">
          {Math.round(liquidLevel * 100)}%
        </div>
      </div>
    </div>
  );
};

export default ScrollBottle;
