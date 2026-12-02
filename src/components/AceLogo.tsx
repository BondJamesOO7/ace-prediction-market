import type { CSSProperties } from 'react'
import aceLogoImg from './ace-logo.png.png'

interface AceLogoProps {
  className?: string
  style?: CSSProperties
}

export function AceLogo({ className = '', style }: AceLogoProps) {
  return (
    <img
      src={aceLogoImg}
      alt="Ace Prediction Market Logo"
      style={style}
      className={`h-24 w-24 shrink-0 object-contain contrast-110 saturate-110 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] sm:h-[116px] sm:w-[116px] ${className}`}
    />
  )
}
