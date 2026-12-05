import { Clock, Cpu, ShieldCheck } from 'lucide-react'

const PILLARS = [
  {
    num: '01',
    title: '100% Non-Custodial USDC',
    desc: 'Funds stay locked in open-source smart contracts on Base until settlement.',
    icon: ShieldCheck,
  },
  {
    num: '02',
    title: 'Triple-Oracle Settlement',
    desc: 'Automated daily resolution via DeFiLlama, CoinGecko & NASDAQ.',
    icon: Cpu,
  },
  {
    num: '03',
    title: '72h Automatic Refund',
    desc: 'Unilateral 100% principal refund if any market goes unsettled.',
    icon: Clock,
  },
]

export function TrustBar() {
  return (
    <section aria-label="Protocol guarantees" className="mb-6 grid gap-4 sm:grid-cols-3">
      {PILLARS.map((p) => {
        const Icon = p.icon
        return (
          <div
            key={p.num}
            className="glass-inner flex flex-col justify-between rounded-3xl p-5 transition-colors duration-200"
            style={{ border: '1px solid var(--border)' }}
          >
            <div className="flex items-center justify-between">
              <span
                className="mono text-[11px] font-bold tracking-[0.16em]"
                style={{ color: 'var(--accent)' }}
              >
                {p.num}
              </span>
              <Icon className="size-4" style={{ color: 'var(--accent)' }} />
            </div>

            <div className="mt-4">
              <h2 className="display text-sm font-bold tracking-tight sm:text-base" style={{ color: 'var(--ink)' }}>
                {p.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed sm:text-[13px]" style={{ color: 'var(--muted)' }}>
                {p.desc}
              </p>
            </div>
          </div>
        )
      })}
    </section>
  )
}
