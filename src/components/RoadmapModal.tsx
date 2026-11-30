import { useState } from 'react'
import { CheckCircle2, Circle, Clock, Map, X } from 'lucide-react'

const PHASES = [
  {
    phase: 'Phase 1 · Live',
    title: 'Base Sepolia Testnet Beta',
    status: 'done' as const,
    items: [
      'Non-custodial parimutuel USDC smart contract with 3-day safety refund',
      'Multi-language interface supporting 10 global languages',
      'Post-bet confirmation flow & 1-click X (Twitter) market sharing',
    ],
  },
  {
    phase: 'Phase 2 · Active',
    title: 'Automated Settlement & RWA Markets',
    status: 'active' as const,
    items: [
      'Triple-source price oracle engine (DeFiLlama, CoinGecko & CoinMarketCap)',
      'Real-World Assets (RWA) markets: tokenized gold (PAXG/XAUT) & RWA tokens (ONDO, LINK)',
      'Scheduled daily settlement at 00:02 UTC with dedicated auto-resolver signer',
    ],
  },
  {
    phase: 'Phase 3 · Next',
    title: 'Base Mainnet Launch',
    status: 'upcoming' as const,
    items: [
      'Production deployment on Base Mainnet with native USDC',
      'Base Builder Code (ERC-8021) attribution & ecosystem leaderboard',
      'Verified smart contract source on BaseScan',
    ],
  },
  {
    phase: 'Phase 4 · Expansion',
    title: 'Multi-Outcome, Equities, Sports & Onchain Oracles',
    status: 'upcoming' as const,
    items: [
      'Multi-option markets (3+ outcomes per question alongside binary YES/NO)',
      'US Equities (NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) regular-close markets',
      'Global football & major tournament markets',
      'Direct Chainlink / Pyth onchain price feed settlement',
    ],
  },
]

export function RoadmapModal() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="glass-inner flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors hover:bg-white/15 sm:text-sm"
        style={{ color: 'var(--ink)' }}
      >
        <Map className="size-3.5" style={{ color: 'var(--accent)' }} />
        <span>Roadmap</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="glass max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                  Product Roadmap
                </h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
                  Building the simplest non-custodial prediction market on Base
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close roadmap"
                className="glass-inner flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/15"
                style={{ color: 'var(--muted)' }}
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-4">
              {PHASES.map((p) => (
                <div key={p.phase} className="glass-inner rounded-2xl p-5">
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
                  <h3 className="display text-base sm:text-lg font-bold" style={{ color: 'var(--ink)' }}>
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
