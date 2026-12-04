import { Clock, Cpu, ShieldCheck } from 'lucide-react'

const PILLARS = [
  {
    num: '01',
    title: '100% Non-Custodial USDC',
    desc: 'Funds stay locked in audited smart contracts until settlement.',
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
    <section
      aria-label="Protocol guarantees"
      className="mb-6 grid gap-3 sm:grid-cols-3"
    >
      {PILLARS.map((p) => {
        const Icon = p.icon
        return (
          <div
            key={p.num}
            className="glass-inner flex items-start gap-3 rounded-2xl px-4 py-3.5"
            style={{ border: '1px solid var(--border)' }}
          >
            <span
              className="mono mt-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-bold"
              style={{
                background: 'var(--surface-strong)',
                color: 'var(--accent)',
              }}
            >
              {p.num}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold sm:text-sm" style={{ color: 'var(--ink)' }}>
                <Icon className="size-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                <span className="truncate">{p.title}</span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                {p.desc}
              </p>
            </div>
          </div>
        )
      })}
    </section>
  )
}
