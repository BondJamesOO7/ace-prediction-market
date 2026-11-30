interface AceLogoProps {
  className?: string
}

export function AceLogo({ className = '' }: AceLogoProps) {
  return (
    <svg
      viewBox="8 12 104 92"
      fill="none"
      xmlns="http://w3.org"
      className={`h-16 w-16 sm:h-20 sm:w-20 shrink-0 ${className}`}
      aria-label="Ace Prediction Market Logo"
    >
      <defs>
        {/* Gradiente Dourado Brilhante */}
        <linearGradient id="aceGold" x1="18" y1="14" x2="92" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5C0" />
          <stop offset="28%" stopColor="#F6CA5E" />
          <stop offset="55%" stopColor="#D4982A" />
          <stop offset="82%" stopColor="#FCE08B" />
          <stop offset="100%" stopColor="#B87D18" />
        </linearGradient>

        {/* Gradiente Prata Metálico Brilhante */}
        <linearGradient id="aceSilver" x1="56" y1="16" x2="98" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#E2E8F0" />
          <stop offset="58%" stopColor="#94A3B8" />
          <stop offset="85%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>

        <filter id="aceShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#040814" floodOpacity="0.5" />
        </filter>
      </defs>

      <g filter="url(#aceShadow)">
        {/* Arco Circular Dourado de Fundo */}
        <path
          d="M 22 68 A 40 40 0 0 1 55 20.5"
          stroke="url(#aceGold)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 65 20.5 A 40 40 0 0 1 98 68"
          stroke="url(#aceGold)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Arco Inferior Dourado */}
        <path
          d="M 33 93 A 40 40 0 0 0 87 93"
          stroke="url(#aceGold)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Perna Esquerda do "A" (Dourado) */}
        <polygon points="60,15 28,99 44,99 60,46" fill="url(#aceGold)" />

        {/* Perna Direita do "A" (Prata Brilhante) */}
        <polygon points="60,15 92,99 76,99 60,46" fill="url(#aceSilver)" />

        {/* Órbita / Anel Dinâmico (Dourado + Prata) */}
        <path
          d="M 12 79 C 8 66, 35 46, 68 37 C 97 29, 113 33, 109 46 C 106 56, 86 69, 60 78"
          stroke="url(#aceGold)"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M 19 83 C 32 89, 65 80, 93 63 C 104 57, 110 50, 109 45"
          stroke="url(#aceSilver)"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}
