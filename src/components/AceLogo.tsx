export function AceLogo({ className = 'size-14' }: { className?: string }) {
  return (
    <svg
      viewBox="12 12 96 96"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      aria-label="Ace Prediction Market Logo"
    >
      <defs>
        {/* Gradientes Safira (Esquerda) */}
        <linearGradient id="sapphireLight" x1="20" y1="18" x2="58" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="45%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="sapphireDark" x1="20" y1="18" x2="58" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>
        <linearGradient id="sapphireRim" x1="22" y1="20" x2="56" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.1" />
        </linearGradient>

        {/* Gradientes Esmeralda (Direita & Seta) */}
        <linearGradient id="emeraldLight" x1="58" y1="18" x2="102" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="45%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="emeraldDark" x1="58" y1="18" x2="102" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id="emeraldRim" x1="62" y1="20" x2="98" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#34D399" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#065F46" stopOpacity="0.1" />
        </linearGradient>

        {/* Gradiente da Seta em V */}
        <linearGradient id="arrowGrad" x1="42" y1="68" x2="102" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="38%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#6EE7B7" />
        </linearGradient>
        <linearGradient id="arrowRim" x1="44" y1="62" x2="100" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#A7F3D0" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Arco Esquerdo Safira + Chanfro + Filete de Luz */}
      <path
        d="M22 95V52C22 33 38 18 57.5 18V27.5C43.5 27.5 31.5 38.5 31.5 52V85L22 95Z"
        fill="url(#sapphireLight)"
      />
      <path
        d="M26.5 90V52C26.5 35.5 40 22.5 57.5 22.5V27.5C43.5 27.5 31.5 38.5 31.5 52V85L26.5 90Z"
        fill="url(#sapphireDark)"
      />
      <path
        d="M22.6 93V52C22.6 33.4 38.3 18.6 57 18.6"
        stroke="url(#sapphireRim)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Arco Direito Esmeralda + Chanfro + Filete de Luz */}
      <path
        d="M62.5 18C82 18 98 33 98 52V95L88.5 85V52C88.5 38.5 76.5 27.5 62.5 27.5V18Z"
        fill="url(#emeraldLight)"
      />
      <path
        d="M62.5 22.5C80 22.5 93.5 35.5 93.5 52V90L88.5 85V52C88.5 38.5 76.5 27.5 62.5 27.5V22.5Z"
        fill="url(#emeraldDark)"
      />
      <path
        d="M63 18.6C81.7 18.6 97.4 33.4 97.4 52V93"
        stroke="url(#emeraldRim)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Perna Esquerda do "A" (Facetas Safira + Vinco Central Iluminado) */}
      <polygon points="60,36 60,54 34,96 24,96" fill="url(#sapphireLight)" />
      <polygon points="60,45 60,54 34,96 29,96" fill="url(#sapphireDark)" />
      <line
        x1="59.4"
        y1="37.5"
        x2="25"
        y2="95.2"
        stroke="url(#sapphireRim)"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* Perna Direita do "A" (Facetas Esmeralda + Vinco Central Iluminado) */}
      <polygon points="60,36 60,54 86,96 96,96" fill="url(#emeraldLight)" />
      <polygon points="60,45 60,54 86,96 91,96" fill="url(#emeraldDark)" />
      <line
        x1="60.6"
        y1="37.5"
        x2="95"
        y2="95.2"
        stroke="url(#emeraldRim)"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* Sombra de profundidade sob a seta em "V" */}
      <path
        d="M44 65.5L59 80.5L94 38.5"
        stroke="#070D19"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.52"
      />

      {/* Corpo principal da Seta ascendente em "V" */}
      <path
        d="M44 64L59 79L94 37"
        stroke="url(#arrowGrad)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Filete de luz especular percorrendo o topo da seta */}
      <path
        d="M44.5 62.2L59 76.7L93 35.8"
        stroke="url(#arrowRim)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ponta triangular da seta com faceta dupla e brilho de borda */}
      <polygon points="103,26 83,31 97,46" fill="url(#emeraldLight)" />
      <polygon points="103,26 91.5,37.5 97,46" fill="url(#emeraldDark)" />
      <polyline
        points="83.8,31.2 102.3,26.5 96.8,45.2"
        stroke="url(#arrowRim)"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
