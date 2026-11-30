interface AceLogoProps {
  className?: string
}

export function AceLogo({ className = '' }: AceLogoProps) {
  return (
    <svg
      viewBox="12 16 176 168"
      fill="none"
      xmlns="http://w3.org"
      className={`h-16 w-16 sm:h-20 sm:w-20 shrink-0 ${className}`}
      aria-label="Ace Prediction Market Logo"
    >
      <defs>
        {/* Dourado Claro (Face Iluminada) */}
        <linearGradient id="goldBright" x1="40" y1="25" x2="95" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF6C3" />
          <stop offset="35%" stopColor="#F4C752" />
          <stop offset="70%" stopColor="#D89B28" />
          <stop offset="100%" stopColor="#F8D878" />
        </linearGradient>

        {/* Dourado Sombreado (Chanfro Interno 3D) */}
        <linearGradient id="goldDark" x1="65" y1="30" x2="105" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4871C" />
          <stop offset="50%" stopColor="#8F5E0C" />
          <stop offset="100%" stopColor="#B87B14" />
        </linearGradient>

        {/* Prata Claro (Face Iluminada) */}
        <linearGradient id="silverBright" x1="100" y1="25" x2="155" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#E2E8F0" />
          <stop offset="75%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#F8FAFC" />
        </linearGradient>

        {/* Prata Sombreado (Chanfro Interno 3D) */}
        <linearGradient id="silverDark" x1="100" y1="30" x2="145" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>

        {/* Gradiente do Anel / Órbita */}
        <linearGradient id="ringGrad" x1="20" y1="135" x2="178" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C88D20" />
          <stop offset="30%" stopColor="#FCE08B" />
          <stop offset="65%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#B87D18" />
        </linearGradient>

        <filter id="logoDrop" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#030712" floodOpacity="0.6" />
        </filter>
      </defs>

      <g filter="url(#logoDrop)">
        {/* 1. ARCO CIRCULAR DOURADO EXTERNO (com abertura no topo e base) */}
        <path
          d="M 38 112 A 64 64 0 0 1 93 29"
          stroke="url(#goldBright)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M 107 29 A 64 64 0 0 1 162 112"
          stroke="url(#goldBright)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M 62 152 A 64 64 0 0 0 138 152"
          stroke="url(#goldDark)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* 2. PARTE TRASEIRA DO ANEL / ÓRBITA (passa por trás do "A") */}
        <path
          d="M 24 134 C 14 114, 58 82, 114 64 C 154 51, 180 56, 174 74"
          stroke="url(#goldDark)"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M 32 126 C 28 112, 66 86, 114 70 C 146 60, 168 62, 166 74"
          stroke="url(#silverDark)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* 3. PERNA ESQUERDA DO "A" — DOURADO 3D FACETADO */}
        {/* Face externa iluminada */}
        <polygon points="100,22 46,162 63,162 100,56" fill="url(#goldBright)" />
        {/* Chanfro interno sombreado */}
        <polygon points="100,22 63,162 76,162 100,82" fill="url(#goldDark)" />

        {/* 4. PERNA DIREITA DO "A" — PRATA 3D FACETADO */}
        {/* Face externa iluminada */}
        <polygon points="100,22 154,162 137,162 100,56" fill="url(#silverBright)" />
        {/* Chanfro interno sombreado */}
        <polygon points="100,22 137,162 124,162 100,82" fill="url(#silverDark)" />

        {/* 5. PARTE FRONTAL DO ANEL / ÓRBITA (cruza na frente do "A" com brilho metálico) */}
        <path
          d="M 24 134 C 36 150, 94 130, 142 102 C 165 89, 177 79, 174 72"
          stroke="url(#ringGrad)"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        {/* Filete interno fino de brilho no anel frontal */}
        <path
          d="M 30 132 C 44 143, 94 125, 138 99 C 157 88, 169 79, 168 74"
          stroke="#060B19"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>
    </svg>
  )
}
