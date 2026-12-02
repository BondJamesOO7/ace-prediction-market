import type { ReactNode } from 'react'
import { ArrowLeftRight, ExternalLink, ShieldCheck, X, Zap } from 'lucide-react'

interface NetworkItem {
  name: string
  bg: string
  border: string
  icon: ReactNode
}

const TOP_NETWORKS: NetworkItem[] = [
  {
    name: 'Arbitrum',
    bg: 'rgba(40, 160, 240, 0.16)',
    border: 'rgba(40, 160, 240, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#213147" />
        <path d="M17.6 10.2 22.8 22h-3.1l-3.7-8.7-2.2 5.2h2.6l1.1 3.5H9.2l5.2-11.8h3.2Z" fill="#28A0F0" />
        <path d="M19.8 10.2 24.4 20.6l-1.8 1.4-5.1-11.8h2.3Z" fill="#96BEDC" />
      </svg>
    ),
  },
  {
    name: 'Avalanche',
    bg: 'rgba(232, 65, 66, 0.16)',
    border: 'rgba(232, 65, 66, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#E84142" />
        <path d="M11.6 21.5H8.5l7.5-13 3.7 6.4-3.8 6.6h-4.3Zm8.2 0h3.7l-1.9-3.3-1.8 3.3Z" fill="#FFF" />
      </svg>
    ),
  },
  {
    name: 'BNB Chain',
    bg: 'rgba(243, 186, 47, 0.16)',
    border: 'rgba(243, 186, 47, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#F3BA2F" />
        <path
          d="m16 8.5 3.1 3.1-1.8 1.8-1.3-1.3-1.3 1.3-1.8-1.8L16 8.5Zm-5.7 5.7 1.8 1.8-1.8 1.8-1.8-1.8 1.8-1.8Zm11.4 0 1.8 1.8-1.8 1.8-1.8-1.8 1.8-1.8ZM16 14.2l1.8 1.8-1.8 1.8-1.8-1.8 1.8-1.8Zm0 6.2 1.3-1.3 1.8 1.8-3.1 3.1-3.1-3.1 1.8-1.8 1.3 1.3Z"
          fill="#1E2026"
        />
      </svg>
    ),
  },
  {
    name: 'Ethereum',
    bg: 'rgba(98, 126, 234, 0.16)',
    border: 'rgba(98, 126, 234, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#627EEA" />
        <path d="M16 6.8v6.8l5.7 2.5L16 6.8Z" fill="#C0CBF6" />
        <path d="M16 6.8 10.3 16.1l5.7-2.5V6.8Z" fill="#FFF" />
        <path d="M16 20.6v4.6l5.7-7.9-5.7 3.3Z" fill="#C0CBF6" />
        <path d="M16 25.2v-4.6l-5.7-3.3 5.7 7.9Z" fill="#FFF" />
        <path d="m16 19.5 5.7-3.4-5.7-2.5v5.9Z" fill="#8197EE" />
        <path d="m10.3 16.1 5.7 3.4v-5.9l-5.7 2.5Z" fill="#C0CBF6" />
      </svg>
    ),
  },
  {
    name: 'Hyperliquid',
    bg: 'rgba(80, 227, 194, 0.16)',
    border: 'rgba(80, 227, 194, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#0B2220" />
        <path
          d="M9.5 16c0-3.2 2.1-5.5 4.3-5.5 1.7 0 2.7 1.4 3.4 2.8.7 1.4 1.5 2.7 3 2.7 1.4 0 2.3-1.2 2.3-2.8 0 3.2-2.1 5.5-4.3 5.5-1.7 0-2.7-1.4-3.4-2.8-.7-1.4-1.5-2.7-3-2.7-1.4 0-2.3 1.2-2.3 2.8Z"
          fill="#50E3C2"
        />
      </svg>
    ),
  },
  {
    name: 'Optimism',
    bg: 'rgba(255, 4, 32, 0.16)',
    border: 'rgba(255, 4, 32, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#FF0420" />
        <text x="16" y="20" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900" fontFamily="sans-serif">
          OP
        </text>
      </svg>
    ),
  },
  {
    name: 'Polygon',
    bg: 'rgba(130, 71, 229, 0.16)',
    border: 'rgba(130, 71, 229, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#8247E5" />
        <path
          d="m20.5 13.2-2.8-1.6c-.5-.3-1.1-.3-1.6 0l-2.8 1.6c-.5.3-.8.8-.8 1.4v3.2c0 .6.3 1.1.8 1.4l2.8 1.6c.5.3 1.1.3 1.6 0l2.8-1.6c.5-.3.8-.8.8-1.4v-3.2c0-.6-.3-1.1-.8-1.4Z"
          fill="none"
          stroke="#FFF"
          strokeWidth="2.1"
        />
      </svg>
    ),
  },
  {
    name: 'Solana',
    bg: 'rgba(20, 241, 149, 0.16)',
    border: 'rgba(20, 241, 149, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#141824" />
        <path d="M10.5 11.2h12.2l-1.9 2.2H8.6l1.9-2.2Z" fill="#14F195" />
        <path d="M8.6 14.9h12.2l1.9 2.2H10.5l-1.9-2.2Z" fill="#00C2FF" />
        <path d="M10.5 18.6h12.2l-1.9 2.2H8.6l1.9-2.2Z" fill="#9945FF" />
      </svg>
    ),
  },
  {
    name: 'Sui',
    bg: 'rgba(77, 162, 255, 0.16)',
    border: 'rgba(77, 162, 255, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#4DA2FF" />
        <path
          d="M16 8.2c2.9 3.6 5.2 6.5 5.2 9.4a5.2 5.2 0 1 1-10.4 0c0-2.9 2.3-5.8 5.2-9.4Z"
          fill="#FFF"
        />
      </svg>
    ),
  },
  {
    name: 'Unichain',
    bg: 'rgba(255, 0, 122, 0.16)',
    border: 'rgba(255, 0, 122, 0.4)',
    icon: (
      <svg viewBox="0 0 32 32" className="size-9">
        <circle cx="16" cy="16" r="15" fill="#FF007A" />
        <path
          d="M11 10.5v6.2a5 5 0 0 0 10 0v-6.2h-2.5v6.2a2.5 2.5 0 0 1-5 0v-6.2H11Z"
          fill="#FFF"
        />
      </svg>
    ),
  },
]
const BASE_USDC = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'
const ARB_USDC = '0xaf88d065e77c8cC2239327C5EDb3A432268e5831'

const PROVIDERS = [
  {
    id: 'relay',
    name: 'Relay',
    badge: 'Fastest • HYPE & Solana',
    description: 'Instant cross-chain bridge with native support for Hyperliquid (HYPE), Solana, and all major EVMs.',
    url: `https://relay.link{BASE_USDC}`,
    recommended: true,
  },
  {
    id: 'jumper',
    name: 'Jumper (LI.FI)',
    badge: 'Multi-Bridge Aggregator',
    description: 'Compares routes across 20+ bridges and DEXs to swap any token directly into USDC on Base.',
    url: `https://jumper.xyz{ARB_USDC}&toChain=8453&toToken=${BASE_USDC}`,
    recommended: false,
  },
  {
    id: 'across',
    name: 'Across',
    badge: 'Low Fee EVM Bridge',
    description: 'Ultra-low fee intents bridge optimized for Ethereum, Arbitrum, Optimism, Polygon, and Base.',
    url: `https://across.to{ARB_USDC}&outputToken=${BASE_USDC}`,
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
          <div className="flex items-center gap-3">
            <div
              className="flex size-11 shrink-0 items-center justify-center rounded-2xl"
              style={{ background: 'var(--surface-strong)', color: 'var(--accent)' }}
            >
              <ArrowLeftRight className="size-6" />
            </div>
            <div>
              <h2 className="display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                Bridge USDC to Base
              </h2>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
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

        {/* Top 10 Redes em 2 linhas de 5 colunas com logo grande e nome nítido */}
        <div className="mt-5">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--subtle)' }}>
            Supported Top 10 Networks
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {TOP_NETWORKS.map((net) => (
              <div
                key={net.name}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl px-2 py-3 text-center transition-colors hover:bg-white/5"
                style={{
                  background: 'var(--surface-strong)',
                  border: '1px solid var(--border)',
                }}
              >
                <div
                  className="flex size-11 items-center justify-center rounded-full"
                  style={{ background: net.bg, border: `1px solid ${net.border}` }}
                >
                  {net.icon}
                </div>
                <span className="text-sm font-bold leading-tight" style={{ color: 'var(--ink)' }}>
                  {net.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Escolha do Provedor de Bridge */}
        <div className="mt-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--subtle)' }}>
            Choose a Bridge Provider
          </p>

          {PROVIDERS.map((provider) => (
            <div
              key={provider.id}
              className="glass-inner flex flex-col justify-between gap-3.5 rounded-2xl p-4 sm:flex-row sm:items-center"
              style={{
                border: provider.recommended ? '1px solid var(--accent)' : '1px solid var(--border)',
              }}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-lg font-bold" style={{ color: 'var(--ink)' }}>
                    {provider.name}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{
                      background: provider.recommended ? 'rgba(56, 189, 248, 0.16)' : 'var(--surface-strong)',
                      color: provider.recommended ? 'var(--accent)' : 'var(--muted)',
                    }}
                  >
                    {provider.recommended && <Zap className="size-3.5" />}
                    {provider.badge}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {provider.description}
                </p>
              </div>

              <a
                href={provider.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${provider.recommended ? 'btn-primary' : ''} inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-all hover:opacity-90`}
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
                <ExternalLink className="size-4" />
              </a>
            </div>
          ))}
        </div>

        {/* Rodapé */}
        <div
          className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm"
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
