import { ArrowLeftRight, ExternalLink, ShieldCheck, X, Zap } from 'lucide-react'

const TOP_NETWORKS: {
  name: string
  short: string
  color: string
  logo: string
}[] = [
  {
    name: 'Arbitrum',
    short: 'ARB',
    color: '#28A0F0',
    logo: 'https://coingecko.com',
  },
  {
    name: 'Avalanche',
    short: 'AVAX',
    color: '#E84142',
    logo: 'https://coingecko.com',
  },
  {
    name: 'BNB Chain',
    short: 'BNB',
    color: '#F3BA2F',
    logo: 'https://coingecko.com',
  },
  {
    name: 'Ethereum',
    short: 'ETH',
    color: '#627EEA',
    logo: 'https://coingecko.com',
  },
  {
    name: 'Hyperliquid',
    short: 'HYPE',
    color: '#50E3C2',
    logo: 'https://coingecko.com',
  },
  {
    name: 'Optimism',
    short: 'OP',
    color: '#FF0420',
    logo: 'https://coingecko.com',
  },
  {
    name: 'Polygon',
    short: 'POL',
    color: '#8247E5',
    logo: 'https://coingecko.com',
  },
  {
    name: 'Solana',
    short: 'SOL',
    color: '#14F195',
    logo: 'https://coingecko.com',
  },
  {
    name: 'Sui',
    short: 'SUI',
    color: '#4DA2FF',
    logo: 'https://coingecko.com',
  },
  {
    name: 'Unichain',
    short: 'UNI',
    color: '#FF007A',
    logo: 'https://coingecko.com',
  },
]

const PROVIDERS = [
  {
    id: 'relay',
    name: 'Relay',
    badge: 'Fastest • HYPE & Solana',
    description: 'Instant cross-chain bridge with native support for Hyperliquid (HYPE), Solana, and all major EVMs.',
    url: 'https://relay.link',
    recommended: true,
  },
  {
    id: 'jumper',
    name: 'Jumper (LI.FI)',
    badge: 'Multi-Bridge Aggregator',
    description: 'Compares routes across 20+ bridges and DEXs to swap any token directly into USDC on Base.',
    url: 'https://jumper.exchange',
    recommended: false,
  },
  {
    id: 'across',
    name: 'Across',
    badge: 'Low Fee EVM Bridge',
    description: 'Ultra-low fee intents bridge optimized for Ethereum, Arbitrum, Optimism, Polygon, and Base.',
    url: 'https://across.to',
    recommended: false,
  },
]

interface BridgeModalProps {
  open: boolean
  onClose: () => void
}

export function BridgeModal({ open, onClose }: BridgeModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-y-auto rounded-3xl p-5 sm:p-6"
        style={{ border: '1px solid var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="flex size-10 shrink-0 items-center justify-center rounded-2xl"
              style={{ background: 'var(--surface-strong)', color: 'var(--accent)' }}
            >
              <ArrowLeftRight className="size-5" />
            </div>
            <div>
              <h2 className="display text-xl font-bold" style={{ color: 'var(--ink)' }}>
                Bridge USDC to Base
              </h2>
              <p className="text-xs" style={{ color: 'var(--muted)' }}>
                Transfer USDC from top networks directly into your Base wallet
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bridge modal"
            className="rounded-full p-2 transition-colors hover:bg-white/10"
            style={{ color: 'var(--muted)' }}
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Top 10 Redes em 2 linhas de 5 colunas com logo em cima e nome embaixo */}
        <div className="mt-5">
          <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--subtle)' }}>
            Supported Top 10 Networks
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {TOP_NETWORKS.map((net) => (
              <div
                key={net.name}
                className="flex flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-2.5 text-center transition-colors hover:bg-white/5"
                style={{
                  background: 'var(--surface-strong)',
                  border: '1px solid var(--border)',
                }}
              >
                <div
                  className="flex size-8 items-center justify-center overflow-hidden rounded-full"
                  style={{ background: `${net.color}22`, border: `1px solid ${net.color}55` }}
                >
                  <img
                    src={net.logo}
                    alt={net.name}
                    className="size-6 rounded-full object-cover"
                    loading="lazy"
                  />
                </div>
                <span className="text-xs font-semibold leading-tight" style={{ color: 'var(--ink)' }}>
                  {net.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Escolha do Provedor de Bridge */}
        <div className="mt-5 space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--subtle)' }}>
            Choose a Bridge Provider
          </p>

          {PROVIDERS.map((provider) => (
            <div
              key={provider.id}
              className="glass-inner flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center"
              style={{
                border: provider.recommended ? '1px solid var(--accent)' : '1px solid var(--border)',
              }}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                    {provider.name}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      background: provider.recommended ? 'rgba(56, 189, 248, 0.16)' : 'var(--surface-strong)',
                      color: provider.recommended ? 'var(--accent)' : 'var(--muted)',
                    }}
                  >
                    {provider.recommended && <Zap className="size-3" />}
                    {provider.badge}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {provider.description}
                </p>
              </div>

              <a
                href={provider.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${provider.recommended ? 'btn-primary' : ''} inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-all hover:opacity-90`}
                style={
                  provider.recommended
                    ? undefined
                    : {
                        background: 'var(--surface-strong)',
                        color: 'var(--ink)',
                        border: '1px solid var(--border)',
                      }
                }
              >
                <span>Open {provider.name}</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Rodapé */}
        <div
          className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--subtle)' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-4" style={{ color: 'var(--success)' }} />
            Destination: Native USDC on Base Mainnet
          </span>
          <span>Non-custodial • Direct to your wallet</span>
        </div>
      </div>
    </div>
  )
}
