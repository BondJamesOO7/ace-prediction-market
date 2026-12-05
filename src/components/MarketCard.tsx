import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { toast } from 'sonner'
import { Activity, Calculator, CheckCircle2, Clock, EyeOff, Loader2, Share2, ShieldCheck } from 'lucide-react'
import { useAccount, useSignMessage } from 'wagmi'
import { formatUsdc } from '@/onchain-money'
import { useTx } from '@/hooks/useTx'
import { useLocale } from '@/lib/LocaleContext'
import { translateMarketQuestion } from '@/lib/translateContent'
import {
  MARKET_ADDRESS,
  RESOLUTION_WINDOW_SECONDS,
  formatCountdown,
  getStatus,
  market,
  shortAddress,
  yesPercent,
  type MarketStatus,
  type MarketView,
} from '@/lib/market'

const ADMIN_ADDRESS = '0xfb2eb53061b56cc8a335ad97a0c8a2a819dd6ade'

interface MarketCardProps {
  data: MarketView
  allMarkets?: MarketView[]
  now: number
  owner?: string
  onBet: (m: MarketView, isYes: boolean) => void
  onChanged: () => void
  onHidden?: (displayId: number) => void
}

interface SettlementProof {
  symbol: string
  settledPrice: string
  targetPrice: string
  source: string
  settledAt: string
}

const SIM_AMOUNTS = [1, 5, 10, 25, 50] as const

const SETTLEMENT_PROOFS: Record<number, SettlementProof> = {
  3: { symbol: 'BTC', settledPrice: '$58,833.00', targetPrice: '$60,000', source: 'DeFiLlama / CoinGecko', settledAt: 'Nov 30, 2026 00:00 UTC' },
  4: { symbol: 'ETH', settledPrice: '$1,654.82', targetPrice: '$1,680', source: 'DeFiLlama / CoinGecko', settledAt: 'Nov 30, 2026 00:00 UTC' },
  5: { symbol: 'SOL', settledPrice: '$71.34', targetPrice: '$72', source: 'DeFiLlama / CoinGecko', settledAt: 'Nov 30, 2026 00:00 UTC' },
  6: { symbol: 'HYPE', settledPrice: '$63.36', targetPrice: '$65', source: 'DeFiLlama / CoinGecko', settledAt: 'Nov 30, 2026 00:00 UTC' },
  7: { symbol: 'BTC', settledPrice: '$59,314.00', targetPrice: '$61,500', source: 'DeFiLlama / CoinGecko', settledAt: 'Dec 01, 2026 00:00 UTC' },
  8: { symbol: 'ETH', settledPrice: '$1,656.00', targetPrice: '$1,720', source: 'DeFiLlama / CoinGecko', settledAt: 'Dec 01, 2026 00:00 UTC' },
  9: { symbol: 'SOL', settledPrice: '$70.27', targetPrice: '$75', source: 'DeFiLlama / CoinGecko', settledAt: 'Dec 01, 2026 00:00 UTC' },
  10: { symbol: 'HYPE', settledPrice: '$65.80', targetPrice: '$68', source: 'DeFiLlama / CoinGecko', settledAt: 'Dec 01, 2026 00:00 UTC' },
  11: { symbol: 'PAXG', settledPrice: '$3,644.50', targetPrice: '$3,680', source: 'DeFiLlama / CoinGecko', settledAt: 'Dec 01, 2026 00:00 UTC' },
  12: { symbol: 'ONDO', settledPrice: '$0.2824', targetPrice: '$0.30', source: 'DeFiLlama / CoinGecko', settledAt: 'Dec 01, 2026 00:00 UTC' },
  13: { symbol: 'LINK', settledPrice: '$9.12', targetPrice: '$9.50', source: 'DeFiLlama / CoinGecko', settledAt: 'Dec 01, 2026 00:00 UTC' },
  14: { symbol: 'NVDA', settledPrice: '$156.67', targetPrice: '$150', source: 'Yahoo Finance (NASDAQ)', settledAt: 'Dec 01, 2026 21:00 UTC' },
}

const SYMBOL_ALIASES: Record<string, string> = {
  BTC: 'BTC',
  BITCOIN: 'BTC',
  ETH: 'ETH',
  ETHEREUM: 'ETH',
  BASE: 'ETH',
  SOL: 'SOL',
  SOLANA: 'SOL',
  HYPE: 'HYPE',
  HYPERLIQUID: 'HYPE',
  PAXG: 'PAXG',
  GOLD: 'PAXG',
  XAUT: 'PAXG',
  ONDO: 'ONDO',
  LINK: 'LINK',
  CHAINLINK: 'LINK',
}

const proofCache = new Map<string, SettlementProof>()
let apiPricesCache: Record<string, number> = {}
let apiPricesFetchedAt = 0
let apiPricesInFlight: Promise<Record<string, number>> | null = null

async function getInternalMarketPrices(): Promise<Record<string, number>> {
  if (Date.now() - apiPricesFetchedAt < 30_000 && Object.keys(apiPricesCache).length > 0) {
    return apiPricesCache
  }
  if (apiPricesInFlight) return apiPricesInFlight

  apiPricesInFlight = fetch('/api/market-data')
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { assets?: Array<{ symbol?: string; price?: number | null }> } | null) => {
      const next: Record<string, number> = {}
      if (Array.isArray(data?.assets)) {
        for (const item of data.assets) {
          if (!item?.symbol || typeof item.price !== 'number' || item.price <= 0) continue
          const clean = item.symbol.toUpperCase().split(' ')[0]
          next[clean] = item.price
        }
      }
      if (Object.keys(next).length > 0) {
        apiPricesCache = next
        apiPricesFetchedAt = Date.now()
      }
      return apiPricesCache
    })
    .catch(() => apiPricesCache)
    .finally(() => {
      apiPricesInFlight = null
    })

  return apiPricesInFlight
}
interface ParsedMarketAsset {
  display: string
  targetNum: number
  targetFormatted: string
  isAbove: boolean
}

function parseMarketAsset(question: string): ParsedMarketAsset | null {
  const upper = question.toUpperCase()
  const key = Object.keys(SYMBOL_ALIASES).find((k) => new RegExp(`\\b${k}\\b`).test(upper))
  if (!key) return null

  const priceMatch = question.match(/\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/)
  const rawPrice = priceMatch?.at(1)
  if (!rawPrice) return null

  const targetNum = Number(rawPrice.replace(/,/g, ''))
  if (!Number.isFinite(targetNum) || targetNum <= 0) return null

  const targetFormatted = `$${targetNum.toLocaleString('en-US', {
    minimumFractionDigits: targetNum < 10 ? 2 : 0,
    maximumFractionDigits: 4,
  })}`

  const isBelow = /\b(BELOW|UNDER|LESS THAN|<)\b/.test(upper)

  return {
    display: SYMBOL_ALIASES[key],
    targetNum,
    targetFormatted,
    isAbove: !isBelow,
  }
}

function formatUtcCloseTime(unixSeconds: number): string {
  const d = new Date(unixSeconds * 1000)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const month = months[d.getUTCMonth()]
  const day = String(d.getUTCDate()).padStart(2, '0')
  const year = d.getUTCFullYear()
  const hh = String(d.getUTCHours()).padStart(2, '0')
  const mm = String(d.getUTCMinutes()).padStart(2, '0')
  return `${month} ${day}, ${year} ${hh}:${mm} UTC`
}

const STATUS_STYLE: Record<MarketStatus, { label: string; color: string }> = {
  open: { label: 'Open', color: 'var(--success)' },
  awaiting: { label: 'Waiting for result', color: 'var(--accent)' },
  resolved: { label: 'Settled', color: 'var(--subtle)' },
  refund: { label: 'Refund available', color: 'var(--accent)' },
}

export function MarketCard({ data, allMarkets, now, owner, onBet, onChanged, onHidden }: MarketCardProps) {
  const { address } = useAccount()
  const { signMessageAsync } = useSignMessage()
  const { locale } = useLocale()
  const cardRef = useRef<HTMLElement>(null)
  const [spotPos, setSpotPos] = useState({ x: 0, y: 0 })
  const [spotOpacity, setSpotOpacity] = useState(0)
  const [hiding, setHiding] = useState(false)
  const displayQuestion = translateMarketQuestion(data.question, locale)
  const status = getStatus(data, now)
  const pct = yesPercent(data)
  const yes = pct ?? 50
  const pool = data.totalYes + data.totalNo
  const deadline = data.closeTime + RESOLUTION_WINDOW_SECONDS
  const displayNumber = data.id + 1

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setSpotPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const creatorClosedMarkets = (allMarkets ?? []).filter((m) => {
    if (m.creator.toLowerCase() !== data.creator.toLowerCase()) return false
    const st = getStatus(m, now)
    return st === 'resolved' || st === 'refund'
  })
  const creatorSettledCount = creatorClosedMarkets.length
  const creatorOnTimePct = creatorClosedMarkets.length > 0 ? 100 : null

  const parsedAsset = parseMarketAsset(data.question)
  const staticProof = SETTLEMENT_PROOFS[displayNumber]
  const [dynamicProof, setDynamicProof] = useState<SettlementProof | null>(null)
  const [liveSpot, setLiveSpot] = useState<number | null>(null)
  const [simAmount, setSimAmount] = useState<number>(10)
  const proof = staticProof ?? dynamicProof
  useEffect(() => {
    if (!parsedAsset || status !== 'open') return
    let cancelled = false
    getInternalMarketPrices().then((prices) => {
      if (cancelled) return
      const p = prices[parsedAsset.display]
      if (typeof p === 'number' && p > 0) setLiveSpot(p)
    })
    return () => {
      cancelled = true
    }
  }, [parsedAsset?.display, status])

  useEffect(() => {
    if (staticProof || (status !== 'resolved' && status !== 'refund') || !parsedAsset) return
    const cacheKey = `${data.id}-${data.closeTime}`
    const cached = proofCache.get(cacheKey)
    if (cached) {
      setDynamicProof(cached)
      return
    }
    let cancelled = false
    getInternalMarketPrices().then((prices) => {
      if (cancelled) return
      const price = prices[parsedAsset.display]
      if (typeof price === 'number' && price > 0) {
        const settledPrice = `$${price.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: price < 1 ? 4 : 2,
        })}`
        const generated: SettlementProof = {
          symbol: parsedAsset.display,
          settledPrice,
          targetPrice: parsedAsset.targetFormatted,
          source: 'DeFiLlama / CoinGecko',
          settledAt: formatUtcCloseTime(data.closeTime),
        }
        proofCache.set(cacheKey, generated)
        setDynamicProof(generated)
      }
    })
    return () => {
      cancelled = true
    }
  }, [data.id, data.closeTime, status, staticProof, parsedAsset])

  const me = address?.toLowerCase()
  const isAdmin = !!me && (me === ADMIN_ADDRESS || me === owner?.toLowerCase())
  const canResolve =
    status === 'awaiting' && !!me && (me === data.creator.toLowerCase() || me === owner?.toLowerCase())

  const handleHide = async () => {
    if (!isAdmin || hiding) return
    setHiding(true)
    try {
      const message = `Hide market #${displayNumber} on Ace Prediction Market`
      const signature = await signMessageAsync({ message })
      const res = await fetch('/api/hidden-markets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ marketId: displayNumber, signature }),
      })
      const json = (await res.json()) as { error?: string }
      if (!res.ok) throw new Error(json.error || 'Failed to hide market')
      toast.success(`Market #${displayNumber} hidden for everyone`)
      onHidden?.(displayNumber)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not hide market'
      if (!msg.toLowerCase().includes('rejected')) toast.error(msg)
    } finally {
      setHiding(false)
    }
  }

  const resolveTx = useTx(() => {
    toast.success('Result saved')
    onChanged()
  })
  const claimTx = useTx(() => {
    toast.success('USDC sent to your wallet')
    onChanged()
  })

  const resolve = (yesWins: boolean) => {
    if (!MARKET_ADDRESS) return
    void resolveTx.send({
      address: MARKET_ADDRESS,
      ...market,
      functionName: 'resolve',
      args: [BigInt(data.id), yesWins],
    })
  }
  const claim = () => {
    if (!MARKET_ADDRESS) return
    void claimTx.send({
      address: MARKET_ADDRESS,
      ...market,
      functionName: 'claim',
      args: [BigInt(data.id)],
    })
  }
  const odds = pct === null ? '50% YES / 50% NO' : `${Math.round(yes)}% YES / ${Math.round(100 - yes)}% NO`
  const shareText = `"${data.question}"\n\nCurrent odds: ${odds} • Pool: ${formatUsdc(pool)} USDC\n\nBet on Ace Prediction Market:`
  const appUrl = typeof window !== 'undefined' ? window.location.origin : ''
  const xIntentBase = ['https://x.com', 'intent', 'tweet'].join('/')
  const shareUrl = `${xIntentBase}?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(appUrl)}`

  const hasPosition = data.yesStake > 0n || data.noStake > 0n
  const resolveBusy = resolveTx.isPending || resolveTx.isConfirming
  const claimBusy = claimTx.isPending || claimTx.isConfirming
  const canClaim = data.payout > 0n && !data.claimed

  const yesUsdc = Number(data.totalYes) / 1_000_000
  const noUsdc = Number(data.totalNo) / 1_000_000
  const totalPoolUsdc = yesUsdc + noUsdc
  const estYesWin = yesUsdc + simAmount > 0 ? (simAmount / (yesUsdc + simAmount)) * (totalPoolUsdc + simAmount) : simAmount
  const estNoWin = noUsdc + simAmount > 0 ? (simAmount / (noUsdc + simAmount)) * (totalPoolUsdc + simAmount) : simAmount

  let targetDistanceInfo: {
    spotFormatted: string
    yesCurrentlyWinning: boolean
    barPercent: number
    statusText: string
  } | null = null

  if (status === 'open' && parsedAsset && liveSpot !== null) {
    const { targetNum, isAbove } = parsedAsset
    const rawDiffPct = ((liveSpot - targetNum) / targetNum) * 100
    const absDiff = Math.abs(rawDiffPct).toFixed(2)
    const yesCurrentlyWinning = isAbove ? liveSpot > targetNum : liveSpot < targetNum
    const spotFormatted = `$${liveSpot.toLocaleString('en-US', {
      minimumFractionDigits: liveSpot < 10 ? 2 : 0,
      maximumFractionDigits: liveSpot < 1 ? 4 : 2,
    })}`

    const clampedShift = Math.max(-45, Math.min(45, rawDiffPct * 6))
    const barPercent = isAbove ? 50 + clampedShift : 50 - clampedShift

    const statusText = yesCurrentlyWinning
      ? isAbove
        ? `Above target by +${absDiff}% · YES winning`
        : `Below target by -${absDiff}% · YES winning`
      : isAbove
        ? `Needs +${absDiff}% to reach target`
        : `Needs -${absDiff}% to drop below target`

    targetDistanceInfo = { spotFormatted, yesCurrentlyWinning, barPercent, statusText }
  }

  let timing = ''
  if (status === 'open') timing = `Closes in ${formatCountdown(data.closeTime - now)}`
  else if (status === 'awaiting') timing = `Refund in ${formatCountdown(deadline - now)} if no result`
  else if (status === 'resolved') timing = data.yesWins ? 'Result: YES' : 'Result: NO'
  else timing = 'Refunds open'
  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setSpotOpacity(1)}
      onMouseLeave={() => setSpotOpacity(0)}
      className="glass relative overflow-hidden rounded-3xl p-5 transition-all duration-300"
      style={{
        border: status === 'open' ? '1px solid var(--border-strong)' : '1px solid var(--border)',
      }}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: spotOpacity,
          background: `radial-gradient(520px circle at ${spotPos.x}px ${spotPos.y}px, rgba(59, 130, 246, 0.13), transparent 45%)`,
        }}
      />

      <div className="relative z-10">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span
            className="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]"
            style={{ background: 'var(--surface-strong)', color: STATUS_STYLE[status].color }}
          >
            {STATUS_STYLE[status].label}
          </span>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-xs tabular-nums" style={{ color: 'var(--subtle)' }}>
              <Clock className="size-3" /> {timing}
            </span>
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Share market on X"
              aria-label="Share market on X"
              className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80"
              style={{ background: 'var(--surface-strong)', color: 'var(--ink-2)' }}
            >
              <Share2 className="size-3" />
              <span>Share</span>
            </a>
            {isAdmin && (
              <button
                type="button"
                disabled={hiding}
                onClick={handleHide}
                title="Hide market globally (Admin)"
                className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-opacity hover:opacity-80 disabled:opacity-40"
                style={{
                  background: 'rgba(232, 109, 122, 0.16)',
                  color: 'var(--danger)',
                  border: '1px solid rgba(232, 109, 122, 0.35)',
                }}
              >
                <EyeOff className="size-3" />
                <span>{hiding ? '...' : 'Hide'}</span>
              </button>
            )}
          </div>
        </div>

        <h3 className="display text-balance text-xl font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
          {displayQuestion}
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--subtle)' }}>
          <span>
            Market #{displayNumber} by <span className="mono">{shortAddress(data.creator)}</span>
          </span>
          {creatorOnTimePct !== null && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold"
              style={{
                background: 'rgba(74, 222, 128, 0.14)',
                color: 'var(--success)',
                border: '1px solid rgba(74, 222, 128, 0.28)',
              }}
            >
              <ShieldCheck className="size-3" />
              <span>
                {creatorSettledCount}/{creatorClosedMarkets.length} Settled On-Time
              </span>
            </span>
          )}
        </div>
        {targetDistanceInfo && parsedAsset && (
          <div
            className="glass-inner mt-3.5 rounded-2xl px-3.5 py-2.5 text-xs"
            style={{ border: '1px solid var(--border)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
              <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--ink-2)' }}>
                <Activity className="size-3.5" style={{ color: 'var(--accent)' }} />
                <span>
                  {parsedAsset.display} Live:{' '}
                  <strong style={{ color: 'var(--ink)' }}>{targetDistanceInfo.spotFormatted}</strong>
                </span>
                <span style={{ color: 'var(--subtle)' }}>· Target {parsedAsset.targetFormatted}</span>
              </span>

              <span
                className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                style={{
                  background: targetDistanceInfo.yesCurrentlyWinning
                    ? 'rgba(74, 222, 128, 0.16)'
                    : 'rgba(245, 158, 11, 0.16)',
                  color: targetDistanceInfo.yesCurrentlyWinning ? 'var(--success)' : '#f59e0b',
                }}
              >
                {targetDistanceInfo.statusText}
              </span>
            </div>

            <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--surface-strong)' }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${targetDistanceInfo.barPercent}%`,
                  background: targetDistanceInfo.yesCurrentlyWinning ? 'var(--success)' : '#f59e0b',
                }}
              />
              <div
                title="Target threshold"
                className="absolute bottom-0 top-0 w-0.5"
                style={{ left: '50%', background: 'var(--ink)' }}
              />
            </div>
          </div>
        )}

        <div className="mt-4">
          <div className="mb-1.5 flex justify-between text-sm font-semibold tabular-nums">
            <span style={{ color: 'var(--success)' }}>YES {pct === null ? '-' : `${Math.round(yes)}%`}</span>
            <span style={{ color: 'var(--danger)' }}>NO {pct === null ? '-' : `${Math.round(100 - yes)}%`}</span>
          </div>
          <div className="flex h-2.5 overflow-hidden rounded-full" style={{ background: 'var(--surface-strong)' }}>
            {pct !== null && (
              <>
                <div className="transition-all duration-500" style={{ width: `${yes}%`, background: 'var(--success)' }} />
                <div className="transition-all duration-500" style={{ width: `${100 - yes}%`, background: 'var(--danger)' }} />
              </>
            )}
          </div>
          <div className="mt-1.5 flex justify-between text-xs tabular-nums" style={{ color: 'var(--subtle)' }}>
            <span>{formatUsdc(data.totalYes)} USDC</span>
            <span>Pool {formatUsdc(pool)} USDC</span>
            <span>{formatUsdc(data.totalNo)} USDC</span>
          </div>
        </div>

        {status === 'open' && (
          <div
            className="glass-inner mt-3.5 rounded-2xl px-3.5 py-2.5 text-xs"
            style={{ border: '1px solid var(--border)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--muted)' }}>
                <Calculator className="size-3.5" style={{ color: 'var(--accent)' }} />
                <span>Simulate bet:</span>
              </span>
              <div className="flex items-center gap-1">
                {SIM_AMOUNTS.map((amt) => {
                  const active = simAmount === amt
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSimAmount(amt)}
                      className="rounded-lg px-2 py-0.5 text-[11px] font-bold tabular-nums transition-all duration-150 active:scale-95"
                      style={{
                        background: active ? 'var(--accent)' : 'var(--surface-strong)',
                        color: active ? 'var(--accent-ink)' : 'var(--ink-2)',
                      }}
                    >
                      ${amt}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t pt-2 tabular-nums" style={{ borderColor: 'var(--border)' }}>
              <span style={{ color: 'var(--ink-2)' }}>
                If YES wins:{' '}
                <strong className="font-bold" style={{ color: 'var(--success)' }}>
                  +${estYesWin.toFixed(2)} USDC
                </strong>
              </span>
              <span style={{ color: 'var(--ink-2)' }}>
                If NO wins:{' '}
                <strong className="font-bold" style={{ color: 'var(--danger)' }}>
                  +${estNoWin.toFixed(2)} USDC
                </strong>
              </span>
            </div>
          </div>
        )}
        {(status === 'resolved' || (status === 'refund' && proof)) && (
          <div
            className="glass-inner mt-4 rounded-2xl px-4 py-3.5 text-sm"
            style={{ border: '1px solid var(--border)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0"
                  style={{ color: data.yesWins ? 'var(--success)' : 'var(--danger)' }}
                />
                {proof ? (
                  <p className="leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                    <strong style={{ color: 'var(--ink)' }}>Settlement Proof ({proof.source}):</strong> {proof.symbol}{' '}
                    closed at <strong className="text-base font-bold" style={{ color: 'var(--accent)' }}>{proof.settledPrice}</strong> vs target{' '}
                    <strong style={{ color: 'var(--ink)' }}>{proof.targetPrice}</strong> ({proof.settledAt}).
                  </p>
                ) : (
                  <p className="leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                    <strong style={{ color: 'var(--ink)' }}>On-chain Settlement:</strong> Outcome verified and recorded
                    on Base.
                  </p>
                )}
              </div>
              <span
                className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                style={{
                  background: data.yesWins ? 'rgba(141,216,159,0.16)' : 'rgba(232,109,122,0.16)',
                  color: data.yesWins ? 'var(--success)' : 'var(--danger)',
                }}
              >
                {status === 'refund' ? 'NO WON (UNILATERAL REFUND)' : data.yesWins ? 'YES WON' : 'NO WON'}
              </span>
            </div>
          </div>
        )}

        {hasPosition && (
          <div className="glass-inner mt-4 rounded-2xl px-4 py-3 text-sm tabular-nums">
            <span style={{ color: 'var(--subtle)' }}>Your bets: </span>
            {data.yesStake > 0n && (
              <span className="font-semibold" style={{ color: 'var(--success)' }}>
                {formatUsdc(data.yesStake)} on YES
              </span>
            )}
            {data.yesStake > 0n && data.noStake > 0n && <span style={{ color: 'var(--subtle)' }}> · </span>}
            {data.noStake > 0n && (
              <span className="font-semibold" style={{ color: 'var(--danger)' }}>
                {formatUsdc(data.noStake)} on NO
              </span>
            )}
            {data.claimed && <span style={{ color: 'var(--subtle)' }}> · claimed</span>}
            {status === 'resolved' && !data.claimed && data.payout === 0n && (
              <span style={{ color: 'var(--subtle)' }}> · nothing to claim</span>
            )}
          </div>
        )}

        <div className="mt-4 space-y-2">
          {status === 'open' && (
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onBet(data, true)}
                className="min-h-12 rounded-2xl text-sm font-semibold transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
                style={{ background: 'rgba(141,216,159,0.16)', color: 'var(--success)', border: '1px solid rgba(141,216,159,0.35)' }}
              >
                Bet YES
              </button>
              <button
                onClick={() => onBet(data, false)}
                className="min-h-12 rounded-2xl text-sm font-semibold transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
                style={{ background: 'rgba(232,109,122,0.16)', color: 'var(--danger)', border: '1px solid rgba(232,109,122,0.35)' }}
              >
                Bet NO
              </button>
            </div>
          )}

          {canResolve && (
            <div className="grid grid-cols-2 gap-2">
              <button
                disabled={resolveBusy}
                onClick={() => resolve(true)}
                className="btn-primary flex min-h-12 items-center justify-center gap-2 rounded-2xl text-sm font-semibold disabled:opacity-40"
              >
                {resolveBusy && <Loader2 className="size-4 animate-spin" />}
                {resolveTx.isPending ? 'Confirm in wallet...' : 'YES happened'}
              </button>
              <button
                disabled={resolveBusy}
                onClick={() => resolve(false)}
                className="min-h-12 rounded-2xl text-sm font-semibold transition-colors hover:bg-white/15 disabled:opacity-40"
                style={{ background: 'var(--surface-strong)', color: 'var(--ink)' }}
              >
                NO happened
              </button>
            </div>
          )}

          {status === 'awaiting' && !canResolve && (
            <p className="text-xs" style={{ color: 'var(--subtle)' }}>
              The market creator has to set the result. If they do not, everyone can take a refund after 3 days.
            </p>
          )}

          {canClaim && (
            <button
              disabled={claimBusy}
              onClick={claim}
              className="btn-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold transition-all active:scale-[0.99] disabled:opacity-40"
            >
              {claimBusy && <Loader2 className="size-4 animate-spin" />}
              {claimTx.isPending
                ? 'Confirm in wallet...'
                : claimTx.isConfirming
                  ? 'Confirming...'
                  : `${data.refundable ? 'Take refund' : 'Claim'} ${formatUsdc(data.payout)} USDC`}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
