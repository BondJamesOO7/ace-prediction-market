import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AceLogo } from './AceLogo'
import { TrustBar } from './TrustBar'
import { LanguageSelector } from './LanguageSelector'
import { MobileAppModal } from './MobileAppModal'
import { ThemeToggle } from './ThemeToggle'

interface WelcomeScreenProps {
  onEnter: () => void
}

export function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  const [entering, setEntering] = useState(false)

  const handleStart = () => {
    if (entering) return
    setEntering(true)
    setTimeout(() => {
      onEnter()
    }, 1250)
  }

  return (
    <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col justify-between px-4 py-4 sm:px-8 sm:py-6">
      {entering && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center backdrop-blur-xl transition-opacity duration-300"
          style={{ background: 'color-mix(in srgb, var(--bg) 92%, transparent)' }}
        >
          <div className="relative flex items-center justify-center">
            <span
              className="absolute size-44 animate-ping rounded-full opacity-20"
              style={{ background: 'var(--accent)' }}
            />
            <AceLogo className="relative z-10 animate-pulse drop-shadow-2xl" style={{ width: 132, height: 132 }} />
          </div>

          <p
            className="display mt-6 text-xl font-extrabold uppercase tracking-[0.22em]"
            style={{ color: 'var(--ink)' }}
          >
            Ace Prediction Market
          </p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
            Syncing live USDC pools on Base...
          </p>

          <div
            className="mt-5 h-2 w-64 overflow-hidden rounded-full"
            style={{ background: 'var(--surface-strong)' }}
          >
            <div
              className="h-full rounded-full"
              style={{
                background: 'var(--accent)',
                animation: 'aceLaunchBar 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
              }}
            />
          </div>

          <style>{`
            @keyframes aceLaunchBar {
              0% { width: 0%; }
              100% { width: 100%; }
            }
          `}</style>
        </div>
      )}

      <header className="relative z-30 flex items-center justify-end gap-2.5">
        <ThemeToggle />
        <LanguageSelector />
      </header>

      <main
        className="my-auto flex flex-col items-center py-2 transition-all duration-500"
        style={{
          opacity: entering ? 0 : 1,
          transform: entering ? 'scale(0.97)' : 'scale(1)',
        }}
      >
        <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[auto_1fr_auto] lg:gap-6">
          <div className="order-2 flex justify-center lg:order-1">
            <MobileAppModal platform="android" variant="showcase" />
          </div>

          <div className="order-1 flex flex-col items-center text-center lg:order-2">
            <AceLogo className="mb-3 drop-shadow-xl" style={{ width: 112, height: 112 }} />

            <span
              className="mb-2 rounded-full px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{
                background: 'var(--surface-strong)',
                color: 'var(--accent)',
                border: '1px solid var(--border-strong)',
              }}
            >
              Precision Forecasting · Base Network
            </span>

            <h1
              className="display text-balance text-4xl font-extrabold tracking-tight sm:text-6xl"
              style={{ color: 'var(--ink)' }}
            >
              Ace Prediction Market
            </h1>

            <p className="mt-2.5 max-w-xl text-sm leading-relaxed sm:text-lg" style={{ color: 'var(--muted)' }}>
              Named after an unreturnable serve — precision peer-to-peer USDC prediction pools enforced by code, with zero house edge.
            </p>
          </div>

          <div className="order-3 flex justify-center">
            <MobileAppModal platform="ios" variant="showcase" />
          </div>
        </div>

        <div className="relative z-20 mt-4 w-full text-left lg:-mt-10">
          <TrustBar />
        </div>

        <button
          type="button"
          onClick={handleStart}
          disabled={entering}
          className="btn-primary group relative z-30 mt-7 inline-flex min-h-14 items-center gap-3 rounded-full px-12 text-base font-bold uppercase tracking-[0.18em] shadow-xl transition-all hover:scale-[1.03] active:scale-[0.98] disabled:opacity-70"
        >
          <span>Enter</span>
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1.5" />
        </button>
      </main>

      <footer className="text-center text-xs" style={{ color: 'var(--subtle)' }}>
        Non-custodial USDC prediction markets · Built on Base
      </footer>
    </div>
  )
}

