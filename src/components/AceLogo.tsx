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
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="sapphireDark" x1="20" y1="18" x2="58" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>

        {/* Gradientes Esmeralda (Direita & Seta) */}
        <linearGradient id="emeraldLight" x1="58" y1="18" x2="102" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="emeraldDark" x1="58" y1="18" x2="102" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>

        {/* Gradiente do Checkmark / Seta */}
        <linearGradient id="arrowGrad" x1="42" y1="68" x2="102" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="40%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      {/* Arco Esquerdo Safira (descendo até a base) */}
      <path
        d="M22 95V52C22 33 38 18 57.5 18V27.5C43.5 27.5 31.5 38.5 31.5 52V85L22 95Z"
        fill="url(#sapphireLight)"
      />
      <path
        d="M26.5 90V52C26.5 35.5 40 22.5 57.5 22.5V27.5C43.5 27.5 31.5 38.5 31.5 52V85L26.5 90Z"
        fill="url(#sapphireDark)"
      />

      {/* Arco Direito Esmeralda (descendo até a base) */}
      <path
        d="M62.5 18C82 18 98 33 98 52V95L88.5 85V52C88.5 38.5 76.5 27.5 62.5 27.5V18Z"
        fill="url(#emeraldLight)"
      />
      <path
        d="M62.5 22.5C80 22.5 93.5 35.5 93.5 52V90L88.5 85V52C88.5 38.5 76.5 27.5 62.5 27.5V22.5Z"
        fill="url(#emeraldDark)"
      />

      {/* Perna Esquerda do "A" (Facetas Safira) */}
      <polygon points="60,36 60,54 34,96 24,96" fill="url(#sapphireLight)" />
      <polygon points="60,45 60,54 34,96 29,96" fill="url(#sapphireDark)" />

      {/* Perna Direita do "A" (Facetas Esmeralda) */}
      <polygon points="60,36 60,54 86,96 96,96" fill="url(#emeraldLight)" />
      <polygon points="60,45 60,54 86,96 91,96" fill="url(#emeraldDark)" />

      {/* Contorno escuro sutil para separar a seta em "V" sobre o "A" */}
      <path
        d="M44 64L59 79L94 37"
        stroke="#0B1120"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.45"
      />

      {/* Seta ascendente em "V" (Checkmark de previsão) */}
      <path
        d="M44 64L59 79L94 37"
        stroke="url(#arrowGrad)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ponta triangular da seta */}
      <polygon points="103,26 83,31 97,46" fill="url(#emeraldLight)" />
    </svg>
  )
}
