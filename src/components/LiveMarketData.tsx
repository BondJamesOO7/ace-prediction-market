import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'

interface AssetQuote {
  symbol: string
  price: number | null
  change24h: number | null
}

const INITIAL_ASSETS: AssetQuote[] = [
  { symbol: 'BTC', price: null, change24h: null },
  { symbol: 'ETH', price: null, change24h: null },
  { symbol: 'SOL', price: null, change24h: null },
  { symbol: 'HYPE', price: null, change24h: null },
  { symbol: 'PAXG (Gold)', price: null, change24h: null },
  { symbol: 'ONDO', price: null, change24h: null },
]

function formatPrice(value: number | null): string {
  if (value === null) return '...'
  if (value >= 1000) return `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
  if (value >= 1) return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 4 })}`
}

function formatCompactUsd(value: number | null): string {
  if (value === null) return '...'
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
  return `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
}

export function LiveMarketData() {
  const [assets, setAssets] = useState<AssetQuote[]>(INITIAL_ASSETS)
  const [baseTvl, setBaseTvl] = useState<number | null>(null)
  const [baseStablecoins, setBaseStablecoins] = useState<number | null>(null)

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const res = await fetch('/api/market-data')
        if (!res.ok || !active) return
        const data = (await res.json()) as {
          assets?: AssetQuote[]
          baseTvl?: number | null
          baseStablecoins?: number | null
        }
        if (Array.isArray(data.assets) && data.assets.length > 0) {
          setAssets(data.assets.slice(0, 6))
        }
        if (typeof data.baseTvl === 'number') setBaseTvl(data.baseTvl)
        if (typeof data.baseStablecoins === 'number') setBaseStablecoins(data.baseStablecoins)
      } catch { /* ignore */ }
    }

    void load()
    const timer = setInterval(() => void load(), 60_000)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  return (
    <section className="glass mb-6 rounded-3xl p-4 sm:p-5" aria-label="Live market data">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="display text-sm font-bold sm:text-base" style={{ color: 'var(--ink)' }}>
          Live market data
        </h2>
        <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--muted)' }}>
          <a
            href="https://coingecko.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
          >
            <span>CoinGecko</span>
            <ExternalLink className="size-3" />
          </a>
          <a
            href="https://defillama.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
          >
            <span>DefiLlama</span>
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
        {assets.map((asset) => {
          const positive = (asset.change24h ?? 0) >= 0
          return (
            <div key={asset.symbol} className="glass-inner rounded-2xl p-3">
              <div className="text-[11px] font-medium" style={{ color: 'var(--muted)' }}>
                {asset.symbol}
              </div>
              <div className="mt-1 text-sm font-bold tabular-nums sm:text-base" style={{ color: 'var(--ink)' }}>
                {formatPrice(asset.price)}
              </div>
              <div
                className="mt-0.5 text-[11px] font-semibold tabular-nums"
                style={{
                  color:
                    asset.change24h === null
                      ? 'var(--subtle)'
                      : positive
                        ? 'var(--success)'
                        : 'var(--danger)',
                }}
              >
                {asset.change24h === null
                  ? 'Live spot'
                  : `${positive ? '+' : ''}${asset.change24h.toFixed(2)}% 24h`}
              </div>
            </div>
          )
        })}

        <div className="glass-inner rounded-2xl p-3">
          <div className="text-[11px] font-medium" style={{ color: 'var(--muted)' }}>
            Base TVL
          </div>
          <div className="mt-1 text-sm font-bold tabular-nums sm:text-base" style={{ color: 'var(--ink)' }}>
            {formatCompactUsd(baseTvl)}
          </div>
          <div className="mt-0.5 text-[11px]" style={{ color: 'var(--subtle)' }}>
            Onchain TVL
          </div>
        </div>

        <div className="glass-inner rounded-2xl p-3">
          <div className="text-[11px] font-medium" style={{ color: 'var(--muted)' }}>
            Base stablecoins
          </div>
          <div className="mt-1 text-sm font-bold tabular-nums sm:text-base" style={{ color: 'var(--ink)' }}>
            {formatCompactUsd(baseStablecoins)}
          </div>
          <div className="mt-0.5 text-[11px]" style={{ color: 'var(--subtle)' }}>
            Total supply
          </div>
        </div>
      </div>
    </section>
  )
}
