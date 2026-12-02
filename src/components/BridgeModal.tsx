import { useState } from 'react'
import { ArrowLeftRight, ExternalLink, X } from 'lucide-react'

const TOP_NETWORKS = [
  'Ethereum',
  'Arbitrum',
  'Optimism',
  'Solana',
  'Hyperliquid (HYPE)',
  'Polygon',
  'BNB Chain',
  'Avalanche',
  'Unichain',
  'Sui',
]

type ProviderId = 'relay' | 'jumper' | 'across'

const PROVIDERS: {
  id: ProviderId
  name: string
  tag: string
  url: string
}[] = [
  {
    id: 'relay',
    name: 'Relay',
    tag: 'Fastest • HYPE & Solana',
    url: 'https://relay.link',
  },
  {
    id: 'jumper',
    name: 'Jumper (LI.FI)',
    tag: 'Multi-bridge Aggregator',
    url: 'https://jumper.exchange',
  },
  {
    id: 'across',
    name: 'Across',
    tag: 'Low Fee EVM Bridge',
    url: 'https://across.to',
  },
]

interface BridgeModalProps {
  open: boolean
  onClose: () => void
}

export function BridgeModal({ open, onClose }: BridgeModalProps) {
  const [selected, setSelected] = useState<ProviderId>('relay')

  if (!open) return null

  const current = PROVIDERS.find((p) => p.id === selected) ?? PROVIDERS[0]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl p-5 sm:p-6"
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

        {/* Top 10 Redes Suportadas */}
        <div className="mt-4">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--subtle)' }}>
            Supported Top 10 Networks
          </p>
          <div className="flex flex-wrap gap-1.5">
            {TOP_NETWORKS.map((net) => (
              <span
                key={net}
                className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{
                  background: 'var(--surface-strong)',
                  color: 'var(--ink-2)',
                  border: '1px solid var(--border)',
                }}
              >
                {net}
              </span>
            ))}
          </div>
        </div>

        {/* Escolha do Provedor de Bridge */}
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {PROVIDERS.map((provider) => {
            const active = provider.id === selected
            return (
              <button
                key={provider.id}
                type="button"
                onClick={() => setSelected(provider.id)}
                className="flex flex-col items-start rounded-2xl px-3.5 py-2.5 text-left transition-all"
                style={{
                  background: active ? 'var(--accent)' : 'var(--surface-strong)',
                  color: active ? 'var(--accent-ink)' : 'var(--ink)',
                  border: active ? '1px solid transparent' : '1px solid var(--border)',
                }}
              >
                <span className="text-sm font-bold">{provider.name}</span>
                <span className="text-[11px] opacity-80">{provider.tag}</span>
              </button>
            )
          })}
        </div>

        {/* Widget Embutido */}
        <div
          className="mt-4 flex-1 overflow-hidden rounded-2xl"
          style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}
        >
          <iframe
            key={current.id}
            src={current.url}
            title={`${current.name} Bridge to Base`}
            className="h-[430px] w-full border-0"
            allow="clipboard-read; clipboard-write"
          />
        </div>

        {/* Rodapé com fallback para abrir em nova aba */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--subtle)' }}>
          <span>Destination token: Native USDC on Base Mainnet</span>
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline hover:opacity-80"
            style={{ color: 'var(--accent)' }}
          >
            Open {current.name} in new tab <ExternalLink className="size-3" />
          </a>
        </div>
      </div>
    </div>
  )
}
