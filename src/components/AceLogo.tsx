export function AceLogo({ className = 'size-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      aria-label="Ace Prediction Market Logo"
    >
      <defs>
        <linearGradient id="aceBg" x1="12" y1="8" x2="108" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#070B16" />
        </linearGradient>

        <linearGradient id="aceSapphire" x1="20" y1="22" x2="64" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#0052FF" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>

        <linearGradient id="aceEmerald" x1="48" y1="92" x2="98" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#6EE7B7" />
        </linearGradient>
      </defs>

      {/* Base arredondada */}
      <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#aceBg)" />
      <rect
        x="4.75"
        y="4.75"
        width="110.5"
        height="110.5"
        rx="27.25"
        stroke="url(#aceSapphire)"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Arco esquerdo em Azul Safira */}
      <path
        d="M27 88V58C27 39.8 41.2 25 59 25"
        stroke="url(#aceSapphire)"
        strokeWidth="8.5"
        strokeLinecap="round"
      />

      {/* Arco direito em Verde Esmeralda */}
      <path
        d="M64 25.4C76.5 27.3 86.8 36.2 90.6 48"
        stroke="url(#aceEmerald)"
        strokeWidth="8.5"
        strokeLinecap="round"
      />

      {/* Perna esquerda do "A" (Safira) */}
      <path
        d="M41 88L60 46L69 65"
        stroke="url(#aceSapphire)"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Traço ascendente + Seta de previsão (Esmeralda) */}
      <path
        d="M49 74L92 43"
        stroke="url(#aceEmerald)"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      <path
        d="M77 41H94V58"
        stroke="url(#aceEmerald)"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
