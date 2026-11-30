export function AceLogo({ className = 'size-14' }: { className?: string }) {
  return (
    <svg
      viewBox="10 10 100 100"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      style={{ filter: 'drop-shadow(0 4px 12px rgba(16, 185, 129, 0.22))' }}
      aria-label="Ace Prediction Market Logo"
    >
      <defs>
        {/* Gradientes Safira (Esquerda) - Alto Contraste 3D */}
        <linearGradient id="sapphireLight" x1="20" y1="18" x2="58" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="40%" stopColor="#3B82F6" />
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

        {/* Gradientes Esmeralda (Direita & Seta) - Alto Contraste 3D */}
        <linearGradient id="emeraldLight" x1="58" y1="18" x2="102" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D1FAE5" />
          <stop offset="40%" stopColor="#10B981" />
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

        {/* Gradiente da Seta em V */}
        <linearGradient id="arrowGrad" x1="42" y1="68" x2="102" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="35%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#A7F3D0" />
        </linearGradient>
      </defs>

      {/* Arco Esquerdo Safira + Chanfro Profundo + Vinco de Luz */}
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
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Arco Direito Esmeralda + Chanfro Profundo + Vinco de Luz */}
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
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Perna Esquerda do "A" (Facetas Safira de Alto Contraste) */}
      <polygon points="60,35 60,55 34,96 23,96" fill="url(#sapphireLight)" />
      <polygon points="60,44 60,55 34,96 28.5,96" fill="url(#sapphireDark)" />
      <line
        x1="59.2"
        y1="36.5"
        x2="24"
        y2="95.2"
        stroke="url(#sapphireRim)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Perna Direita do "A" (Facetas Esmeralda de Alto Contraste) */}
      <polygon points="60,35 60,55 86,96 97,96" fill="url(#emeraldLight)" />
      <polygon points="60,44 60,55 86,96 91.5,96" fill="url(#emeraldDark)" />
      <line
        x1="60.8"
        y1="36.5"
        x2="96"
        y2="95.2"
        stroke="url(#emeraldRim)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Sombra projetada sob a seta em "V" */}
      <path
        d="M44 66L59 81L94 39"
        stroke="#040812"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.65"
      />

      {/* Corpo principal da Seta ascendente em "V" */}
      <path
        d="M44 64L59 79L94 37"
        stroke="url(#arrowGrad)"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Filete branco brilhante no topo da seta */}
      <path
        d="M44.5 61.8L59 76.3L93 35.3"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ponta triangular da seta com faceta dupla e brilho */}
      <polygon points="104,25 82,30.5 97.5,47" fill="url(#emeraldLight)" />
      <polygon points="104,25 91.5,37.5 97.5,47" fill="url(#emeraldDark)" />
      <polyline
        points="83,30.8 103.2,25.6 97.2,46"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
