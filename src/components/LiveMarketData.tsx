import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'

interface AssetQuote {
  symbol: string
  price: number
  change24h: number
}

interface LiveStats {
  assets: AssetQuote[]
  baseTvl: number | null
  baseStablecoins: number | null
}

function formatPrice(value: number): string {
  if (value >= 1000) return `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
  if (value >= 1) return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 4 })}`
}

function formatCompactUsd(value: number): string {
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
  return `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
}

export function LiveMarketData() {
  const [stats, setStats] = useState<LiveStats | null>(null)

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const [pricesRes, chainsRes, stablesRes] = await Promise.all([
          fetch(
            'https://coingecko.com',
          ),
          fetch('https://llama.fi'),
          fetch('https://llama.fi'),
        ])

        const pricesJson = pricesRes.ok
          ? ((await pricesRes.json()) as Record<string, { usd?: number; usd_24h_change?: number }>)
          : {}
        const chainsJson = chainsRes.ok
          ? ((await chainsRes.json()) as Array<{ name?: string; tvl?: number }>)
          : []
        const stablesJson = stablesRes.ok
          ? ((await stablesRes.json()) as Array<{ name?: string; totalCirculatingUSD?: { peggedUSD?: number } }>)
          : []

        const mapAsset = (id: string, symbol: string): AssetQuote | null => {
          const item = pricesJson[id]
          if (!item || typeof item.usd !== 'number') return null
          return {
            symbol,
            price: item.usd,
            change24h: typeof item.usd_24h_change === 'number' ? item.usd_24h_change : 0,
          }
        }

        const assets = [
          mapAsset('bitcoin', 'BTC'),
          mapAsset('ethereum', 'ETH'),
          mapAsset('solana', 'SOL'),
          mapAsset('hyperliquid', 'HYPE'),
          mapAsset('pax-gold', 'PAXG (Gold)'),
          mapAsset('ondo-finance', 'ONDO'),
        ].filter((a): a is AssetQuote => a !== null)

        const baseChain = chainsJson.find((c) => c.name?.toLowerCase() === 'base')
        const baseStable = stablesJson.find((c) => c.name?.toLowerCase() === 'base')

        if (active) {
          setStats({
            assets,
            baseTvl: typeof baseChain?.tvl === 'number' ? baseChain.tvl : null,
            baseStablecoins:
              typeof baseStable?.totalCirculatingUSD?.peggedUSD === 'number'
                ? baseStable.totalCirculatingUSD.peggedUSD
                : null,
          })
        }
      } catch {
        // Silent fail so UI never breaks on rate limits
      }
    }

    void load()
    const timer = setInterval(() => void load(), 60_000)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  if (!stats || stats.assets.length === 0) return null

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
        {stats.assets.map((asset) => {
          const positive = asset.change24h >= 0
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
                style={{ color: positive ? 'var(--success)' : 'var(--danger)' }}
              >
                {positive ? '+' : ''}
                {asset.change24h.toFixed(2)}% 24h
              </div>
            </div>
          )
        })}

        {stats.baseTvl !== null && (
          <div className="glass-inner rounded-2xl p-3">
            <div className="text-[11px] font-medium" style={{ color: 'var(--muted)' }}>
              Base TVL
            </div>
            <div className="mt-1 text-sm font-bold tabular-nums sm:text-base" style={{ color: 'var(--ink)' }}>
              {formatCompactUsd(stats.baseTvl)}
            </div>
            <div className="mt-0.5 text-[11px]" style={{ color: 'var(--subtle)' }}>
              Onchain TVL
            </div>
          </div>
        )}

        {stats.baseStablecoins !== null && (
          <div className="glass-inner rounded-2xl p-3">
            <div className="text-[11px] font-medium" style={{ color: 'var(--muted)' }}>
              Base stablecoins
            </div>
            <div className="mt-1 text-sm font-bold tabular-nums sm:text-base" style={{ color: 'var(--ink)' }}>
              {formatCompactUsd(stats.baseStablecoins)}
            </div>
            <div className="mt-0.5 text-[11px]" style={{ color: 'var(--subtle)' }}>
              Total supply
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
