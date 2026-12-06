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
    <div className="relative mx-auto flex min-h-dvh max-w-5xl flex-col justify-between px-4 py-8">
      {entering && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center backdrop-blur-xl transition-opacity duration-300"
          style={{ background: 'color-mix(in srgb, var(--bg) 92%, transparent)' }}
        >
          <div className="relative flex items-center justify-center">
            <span
              className="absolute size-36 animate-ping rounded-full opacity-20"
              style={{ background: 'var(--accent)' }}
            />
            <AceLogo className="relative z-10 animate-pulse drop-shadow-2xl" style={{ width: 112, height: 112 }} />
          </div>

          <p
            className="display mt-6 text-lg font-extrabold uppercase tracking-[0.22em]"
            style={{ color: 'var(--ink)' }}
          >
            Ace Prediction Market
          </p>
          <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
            Syncing live USDC pools on Base...
          </p>

          <div
            className="mt-5 h-1.5 w-56 overflow-hidden rounded-full"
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

      <div className="flex flex-wrap items-center justify-between gap-2">
        <MobileAppModal platform="android" />

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSelector />
          <MobileAppModal platform="ios" />
        </div>
      </div>

      <main
        className="my-auto flex flex-col items-center py-8 text-center transition-all duration-500"
        style={{
          opacity: entering ? 0 : 1,
          transform: entering ? 'scale(0.97)' : 'scale(1)',
        }}
      >
        <div className="mb-4 flex flex-col items-center">
          <AceLogo className="mb-4 drop-shadow-md" style={{ width: 120, height: 120 }} />

          <span
            className="mb-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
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
        </div>

        <p className="mt-3 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--muted)' }}>
          Named after an unreturnable serve — precision peer-to-peer USDC prediction pools enforced by code, with zero house edge.
        </p>

        <div className="mt-8 w-full text-left">
          <TrustBar />
        </div>

        <button
          type="button"
          onClick={handleStart}
          disabled={entering}
          className="btn-primary group mt-8 inline-flex min-h-14 items-center gap-3 rounded-full px-10 text-base font-bold uppercase tracking-[0.16em] shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
        >
          <span>Enter</span>
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </button>
      </main>

      <footer className="text-center text-xs" style={{ color: 'var(--subtle)' }}>
        Non-custodial USDC prediction markets · Built on Base
      </footer>
    </div>
  )
}
