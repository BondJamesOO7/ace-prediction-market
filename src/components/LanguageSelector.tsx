import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Globe } from 'lucide-react'
import { LANGUAGES, type Locale } from '@/lib/i18n'
import { useLocale } from '@/lib/LocaleContext'

const PRIORITY_ORDER: Locale[] = ['en', 'pt', 'es', 'zh', 'ko', 'ja', 'fr', 'de', 'ru', 'id']

const FLAGS: Record<Locale, ReactNode> = {
  en: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="24" fill="#B22234" />
      <path d="M0 4h24M0 8h24M0 12h24M0 16h24M0 20h24" stroke="#FFF" strokeWidth="2" />
      <rect width="11" height="13" fill="#3C3B6E" />
    </svg>
  ),
  pt: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="24" fill="#009B3A" />
      <polygon points="12,3 21,12 12,21 3,12" fill="#FEDF00" />
      <circle cx="12" cy="12" r="4.5" fill="#002776" />
    </svg>
  ),
  es: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="24" fill="#AA151B" />
      <rect y="6" width="24" height="12" fill="#F1BF00" />
    </svg>
  ),
  zh: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="24" fill="#DE2910" />
      <polygon points="6,4 7.2,7.5 4,5.4 8,5.4 4.8,7.5" fill="#FFDE00" />
    </svg>
  ),
  ko: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="24" fill="#FFF" />
      <path d="M12 7a5 5 0 0 1 0 10 2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 0 0-5Z" fill="#CD2E3A" />
      <path d="M12 17a5 5 0 0 1 0-10 2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5Z" fill="#0047A0" />
    </svg>
  ),
  ja: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="24" fill="#FFF" />
      <circle cx="12" cy="12" r="5.5" fill="#BC002D" />
    </svg>
  ),
  fr: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="8" height="24" fill="#002395" />
      <rect x="8" width="8" height="24" fill="#FFF" />
      <rect x="16" width="8" height="24" fill="#ED2939" />
    </svg>
  ),
  de: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="8" fill="#000" />
      <rect y="8" width="24" height="8" fill="#DD0000" />
      <rect y="16" width="24" height="8" fill="#FFCE00" />
    </svg>
  ),
  ru: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="8" fill="#FFF" />
      <rect y="8" width="24" height="8" fill="#0039A6" />
      <rect y="16" width="24" height="8" fill="#D52B1E" />
    </svg>
  ),
  id: (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 rounded-full">
      <rect width="24" height="12" fill="#CE1126" />
      <rect y="12" width="24" height="12" fill="#FFF" />
    </svg>
  ),
}

export function LanguageSelector() {
  const { locale, setLocale } = useLocale()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const orderedLanguages = [...LANGUAGES].sort((a, b) => {
    const ia = PRIORITY_ORDER.indexOf(a.code)
    const ib = PRIORITY_ORDER.indexOf(b.code)
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib)
  })

  const current = orderedLanguages.find((lang) => lang.code === locale) ?? orderedLanguages[0]

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Select language"
        aria-expanded={open}
        className="glass-inner flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors hover:bg-white/15"
        style={{ color: 'var(--ink)' }}
      >
        {FLAGS[current.code] ?? <Globe className="size-3.5" style={{ color: 'var(--accent)' }} />}
        <span>{current.label}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="glass-inner absolute right-0 z-50 mt-2 grid w-80 grid-cols-2 gap-0.5 overflow-hidden rounded-2xl p-1.5 shadow-xl backdrop-blur-xl"
          style={{ background: 'var(--surface-strong)' }}
        >
          {orderedLanguages.map((lang) => {
            const active = lang.code === locale
            return (
              <button
                key={lang.code}
                type="button"
                role="menuitem"
                onClick={() => {
                  setLocale(lang.code)
                  setOpen(false)
                }}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors hover:bg-white/10"
                style={{
                  color: active ? 'var(--accent)' : 'var(--ink)',
                  fontWeight: active ? 600 : 500,
                }}
              >
                <span className="flex items-center gap-2 truncate">
                  {FLAGS[lang.code]}
                  <span className="truncate">{lang.nativeName}</span>
                </span>
                {active && <Check className="size-3.5 shrink-0" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
