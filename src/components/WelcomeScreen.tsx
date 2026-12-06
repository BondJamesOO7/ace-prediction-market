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
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col justify-between px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <MobileAppModal platform="android" />

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSelector />
          <MobileAppModal platform="ios" />
        </div>
      </div>

      <main className="my-auto flex flex-col items-center py-8 text-center">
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
          onClick={onEnter}
          className="btn-primary group mt-8 inline-flex min-h-14 items-center gap-3 rounded-full px-10 text-base font-bold uppercase tracking-[0.16em] shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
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
