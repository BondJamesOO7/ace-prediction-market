interface AceLogoProps {
  className?: string
}

export function AceLogo({ className = 'size-14' }: AceLogoProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      aria-label="Ace Prediction Market Logo"
    >
      <defs>
        {/* Gradiente Dourado Brilhante */}
        <linearGradient id="aceGold" x1="18" y1="14" x2="92" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF3B8" />
          <stop offset="28%" stopColor="#F5C85C" />
          <stop offset="55%" stopColor="#D4982A" />
          <stop offset="82%" stopColor="#FCE08B" />
          <stop offset="100%" stopColor="#B87D18" />
        </linearGradient>

        {/* Gradiente Prata Metálico Brilhante */}
        <linearGradient id="aceSilver" x1="56" y1="16" x2="98" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#E2E8F0" />
          <stop offset="58%" stopColor="#94A3B8" />
          <stop offset="85%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>

        {/* Sombra sutil para dar profundidade 3D */}
        <filter id="aceShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#040814" floodOpacity="0.45" />
        </filter>
      </defs>

      <g filter="url(#aceShadow)">
        {/* Arco Circular Dourado de Fundo (parte superior) */}
        <path
          d="M 23 68 A 39 39 0 0 1 56 21.5"
          stroke="url(#aceGold)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M 64 21.5 A 39 39 0 0 1 97 68"
          stroke="url(#aceGold)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Arco Inferior Dourado */}
        <path
          d="M 35 92 A 39 39 0 0 0 85 92"
          stroke="url(#aceGold)"
          strokeWidth="3.8"
          strokeLinecap="round"
        />

        {/* Perna Esquerda do "A" (Dourado) */}
        <polygon points="60,16 30,98 44,98 60,48" fill="url(#aceGold)" />

        {/* Perna Direita do "A" (Prata Brilhante) */}
        <polygon points="60,16 90,98 76,98 60,48" fill="url(#aceSilver)" />

        {/* Órbita / Anel Dinâmico (Dourado + Prata) */}
        <path
          d="M 14 78 C 10 66, 36 47, 68 38 C 96 30, 112 34, 108 46 C 105 55, 86 68, 60 77"
          stroke="url(#aceGold)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 20 82 C 32 88, 64 79, 92 63 C 103 57, 109 50, 108 45"
          stroke="url(#aceSilver)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}
