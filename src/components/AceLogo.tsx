export function AceLogo({ className = 'size-14' }: { className?: string }) {
  return (
    <svg
      viewBox="6 2 118 104"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      style={{ filter: 'drop-shadow(0 4px 10px rgba(16, 185, 129, 0.2))' }}
      aria-label="Ace Prediction Market Logo"
    >
      <defs>
        {/* Gradientes Safira (Esquerda) */}
        <linearGradient id="sapphireLight" x1="20" y1="18" x2="58" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="45%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="sapphireDark" x1="20" y1="18" x2="58" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="sapphireRim" x1="22" y1="20" x2="56" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0.15" />
        </linearGradient>

        {/* Gradientes Esmeralda (Direita) */}
        <linearGradient id="emeraldLight" x1="58" y1="18" x2="102" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="45%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="emeraldDark" x1="58" y1="18" x2="102" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
        <linearGradient id="emeraldRim" x1="62" y1="20" x2="98" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#6EE7B7" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.15" />
        </linearGradient>

        {/* Gradiente da Seta Longa (nítido no fundo claro e escuro) */}
        <linearGradient id="arrowGrad" x1="32" y1="64" x2="116" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="42%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      {/* Arco Esquerdo Safira */}
      <path
        d="M21 95V52C21 32.5 37.5 17 57.5 17V28C43.5 28 31.5 39 31.5 52V85L21 95Z"
        fill="url(#sapphireLight)"
      />
      <path
        d="M26.5 90V52C26.5 35.5 40 22.5 57.5 22.5V28C43.5 28 31.5 39 31.5 52V85L26.5 90Z"
        fill="url(#sapphireDark)"
      />
      <path
        d="M22 93V52C22 33.2 38 18 57 18"
        stroke="url(#sapphireRim)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Arco Direito Esmeralda */}
      <path
        d="M62.5 17C82.5 17 99 32.5 99 52V95L88.5 85V52C88.5 39 76.5 28 62.5 28V17Z"
        fill="url(#emeraldLight)"
      />
      <path
        d="M62.5 22.5C80 22.5 93.5 35.5 93.5 52V90L88.5 85V52C88.5 39 76.5 28 62.5 28V22.5Z"
        fill="url(#emeraldDark)"
      />
      <path
        d="M63 18C82 18 98 33.2 98 52V93"
        stroke="url(#emeraldRim)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Perna Esquerda do "A" */}
      <polygon points="60,35 60,55 34,96 23,96" fill="url(#sapphireLight)" />
      <polygon points="60,44 60,55 34,96 28.5,96" fill="url(#sapphireDark)" />
      <line
        x1="59.2"
        y1="36.5"
        x2="24"
        y2="95.2"
        stroke="url(#sapphireRim)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Perna Direita do "A" */}
      <polygon points="60,35 60,55 86,96 97,96" fill="url(#emeraldLight)" />
      <polygon points="60,44 60,55 86,96 91.5,96" fill="url(#emeraldDark)" />
      <line
        x1="60.8"
        y1="36.5"
        x2="96"
        y2="95.2"
        stroke="url(#emeraldRim)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Recorte limpo adaptativo ao fundo (elimina contorno preto no tema claro) */}
      <path
        d="M34 61L55 80L109 20"
        stroke="var(--bg)"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Haste longa da Seta cruzando o "A" */}
      <path
        d="M34 61L55 80L109 20"
        stroke="url(#arrowGrad)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Filete de luz no topo da haste */}
      <path
        d="M34.5 58.8L55 77.3L108 18.4"
        stroke="#FFFFFF"
        strokeOpacity="0.8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ponta triangular ampla e projetada bem para fora */}
      <polygon points="120,8 95,15 113,32" fill="url(#emeraldLight)" />
      <polygon points="120,8 105.5,23 113,32" fill="url(#emeraldDark)" />
      <polyline
        points="96,15.4 119.2,8.8 112.6,31"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
