import aceLogoImg from './ace-logo.png.png'

interface AceLogoProps {
  className?: string
}

export function AceLogo({ className = '' }: AceLogoProps) {
  return (
    <img
      src={aceLogoImg}
      alt="Ace Prediction Market Logo"
      className={`h-16 w-16 sm:h-20 sm:w-20 shrink-0 object-contain drop-shadow-md ${className}`}
    />
  )
}
