import { useState } from 'react'
import { CheckCircle2, Circle, Clock, Map, X } from 'lucide-react'
import { useLocale } from '@/lib/LocaleContext'
import { ROADMAP_COPY } from '@/lib/roadmapTranslations'
import { MobileAppModal } from './MobileAppModal'

export function RoadmapModal() {
  const [open, setOpen] = useState(false)
  const { locale } = useLocale()
  const copy = ROADMAP_COPY[locale] ?? ROADMAP_COPY.en

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="glass-inner flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors hover:bg-white/15 sm:text-sm"
        style={{ color: 'var(--ink)' }}
      >
        <Map className="size-3.5" style={{ color: 'var(--accent)' }} />
        <span>{copy.button}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-7"
            style={{ background: 'var(--bg)', color: 'var(--ink)', border: '1px solid var(--border-strong)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                  {copy.title}
                </h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
                  {copy.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close roadmap"
                className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/15"
                style={{ background: 'var(--surface-strong)', color: 'var(--muted)' }}
              >
                <X className="size-5" />
              </button>
            </div>

            <div
              className="mb-5 flex flex-wrap items-center gap-2.5 rounded-2xl p-3.5"
              style={{ background: 'var(--surface-strong)', border: '1px solid var(--border)' }}
            >
              <MobileAppModal platform="android" variant="pill" />
              <MobileAppModal platform="ios" variant="pill" />
            </div>

            <div className="space-y-4">
              {copy.phases.map((p) => (
                <div
                  key={p.phase}
                  className="rounded-2xl p-5"
                  style={{ background: 'var(--surface-strong)', border: '1px solid var(--border)' }}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{
                        color:
                          p.status === 'done'
                            ? 'var(--success)'
                            : p.status === 'active'
                              ? 'var(--accent)'
                              : 'var(--subtle)',
                      }}
                    >
                      {p.phase}
                    </span>
                    {p.status === 'done' && <CheckCircle2 className="size-4" style={{ color: 'var(--success)' }} />}
                    {p.status === 'active' && <Clock className="size-4" style={{ color: 'var(--accent)' }} />}
                    {p.status === 'upcoming' && <Circle className="size-4" style={{ color: 'var(--subtle)' }} />}
                  </div>
                  <h3 className="display text-base font-bold sm:text-lg" style={{ color: 'var(--ink)' }}>
                    {p.title}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                    {p.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-current opacity-70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
