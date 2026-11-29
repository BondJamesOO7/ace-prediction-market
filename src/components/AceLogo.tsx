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
        <linearGradient id="aceSapphire" x1="18" y1="20" x2="64" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#0052FF" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>

        <linearGradient id="aceEmerald" x1="46" y1="94" x2="102" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      {/* Arco esquerdo em Azul Safira */}
      <path
        d="M22 92V56C22 35.5 38.2 19 58.5 19"
        stroke="url(#aceSapphire)"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Arco direito em Verde Esmeralda */}
      <path
        d="M65 19.5C79.5 21.8 91.2 32 95.5 45.5"
        stroke="url(#aceEmerald)"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Perna esquerda do "A" (Safira) */}
      <path
        d="M38 92L60 44L70.5 66"
        stroke="url(#aceSapphire)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Traço ascendente + Seta de previsão (Esmeralda) */}
      <path
        d="M47 76L97 40"
        stroke="url(#aceEmerald)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M79 38H99V58"
        stroke="url(#aceEmerald)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
