import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { CalendarClock, Check, Loader2, Sparkles } from 'lucide-react'
import { erc20Abi, parseUnits } from 'viem'
import { useAccount, usePublicClient, useSwitchChain, useWriteContract } from 'wagmi'
import { Sheet } from './Sheet'
import { ARC_CHAIN_ID, MARKET_ADDRESS, USDC_ADDRESS, getStatus, market, type MarketView } from '@/lib/market'

interface TodayMarketsSheetProps {
  open: boolean
  markets: MarketView[]
  onClose: () => void
  onDone: () => void
}

interface DailyCandidate {
  id: string
  symbol: string
  question: string
  closeUnix: number
  scheduleLabel: string
  isEquity: boolean
}

const SEED_OPTIONS = [0, 1, 2, 5] as const

const DAILY_ASSETS = [
  { symbol: 'BTC', label: 'BTC', decimals: 0, isEquity: false },
  { symbol: 'ETH', label: 'ETH', decimals: 0, isEquity: false },
  { symbol: 'SOL', label: 'SOL (Solana)', decimals: 2, isEquity: false },
  { symbol: 'HYPE', label: 'HYPE (Hyperliquid)', decimals: 2, isEquity: false },
  { symbol: 'PAXG', label: 'PAXG (Gold)', decimals: 0, isEquity: false },
  { symbol: 'ONDO', label: 'ONDO', decimals: 4, isEquity: false },
  { symbol: 'LINK', label: 'LINK (Chainlink)', decimals: 2, isEquity: false },
  { symbol: 'NVDA', label: 'NVDA (NASDAQ)', decimals: 2, isEquity: true },
]

function formatUtcDay(d: Date): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${months[d.getUTCMonth()]} ${String(d.getUTCDate()).padStart(2, '0')}`
}

function buildCandidates(prices: Record<string, number>, existing: MarketView[]): DailyCandidate[] {
  const now = new Date()
  const nowUnix = Math.floor(now.getTime() / 1000)

  const nextMidnightUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0) / 1000
  const cryptoBetCloseUnix = nextMidnightUtc - 2 * 3600
  const cryptoDateStr = formatUtcDay(new Date(nextMidnightUtc * 1000))

  const sameDayEquityResultUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 21, 0, 0) / 1000
  const equityResultUtc =
    nowUnix < sameDayEquityResultUtc - 1800 ? sameDayEquityResultUtc : sameDayEquityResultUtc + 86400
  const equityDateObj = new Date(equityResultUtc * 1000)
  const equityWeekday = equityDateObj.getUTCDay()
  const isEquityTradingDay = equityWeekday >= 1 && equityWeekday <= 5
  const equityBetCloseUnix = equityResultUtc - 2 * 3600
  const equityDateStr = formatUtcDay(equityDateObj)

  const openQuestions = new Set(
    existing.filter((m) => getStatus(m, nowUnix) === 'open').map((m) => m.question.toLowerCase()),
  )

  const list: DailyCandidate[] = []

  for (const item of DAILY_ASSETS) {
    if (item.isEquity && !isEquityTradingDay) continue
    const spot = prices[item.symbol]
    if (!spot || spot <= 0) continue

    const formattedPrice = `$${spot.toLocaleString('en-US', {
      minimumFractionDigits: item.decimals,
      maximumFractionDigits: item.decimals,
    })}`

    const question = item.isEquity
      ? `Will ${item.label} close higher on ${equityDateStr} at 21:00 UTC than ${formattedPrice}?`
      : `Will ${item.label} close higher on ${cryptoDateStr} at 00:00 UTC than ${formattedPrice}?`

    if (openQuestions.has(question.toLowerCase())) continue

    list.push({
      id: item.symbol,
      symbol: item.symbol,
      question,
      closeUnix: item.isEquity ? equityBetCloseUnix : cryptoBetCloseUnix,
      scheduleLabel: item.isEquity
        ? 'US Equities (Fri/Mon-Fri): Bets close 16:00 BRT · Result 18:00 BRT'
        : 'Crypto & RWA 24/7: Bets close 19:00 BRT · Result 21:00 BRT',
      isEquity: item.isEquity,
    })
  }

  const ethSpot = prices['ETH']
  const btcSpot = prices['BTC']
  if (ethSpot && btcSpot && ethSpot > 0 && btcSpot > 0) {
    const ratio = (ethSpot / btcSpot).toFixed(6)
    const ratioQuestion = `Will ETH/BTC close higher on ${cryptoDateStr} at 00:00 UTC than ${ratio} BTC?`
    if (!openQuestions.has(ratioQuestion.toLowerCase())) {
      list.splice(2, 0, {
        id: 'ETH/BTC',
        symbol: 'ETH/BTC',
        question: ratioQuestion,
        closeUnix: cryptoBetCloseUnix,
        scheduleLabel: 'Crypto & RWA 24/7: Bets close 19:00 BRT · Result 21:00 BRT',
        isEquity: false,
      })
    }
  }

  return list
}

export function TodayMarketsSheet({ open, markets, onClose, onDone }: TodayMarketsSheetProps) {
  return (
    <Sheet open={open} title="Create today's markets" onClose={onClose}>
      {open && <TodayMarketsForm markets={markets} onClose={onClose} onDone={onDone} />}
    </Sheet>
  )
}
function TodayMarketsForm({
  markets,
  onClose,
  onDone,
}: {
  markets: MarketView[]
  onClose: () => void
  onDone: () => void
}) {
  const { address, chainId } = useAccount()
  const { switchChain } = useSwitchChain()
  const publicClient = usePublicClient({ chainId: ARC_CHAIN_ID })
  const { writeContractAsync } = useWriteContract()

  const [candidates, setCandidates] = useState<DailyCandidate[]>([])
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [seedPerSide, setSeedPerSide] = useState<number>(1)
  const [loadingPrices, setLoadingPrices] = useState(true)
  const [progress, setProgress] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/market-data')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { assets?: Array<{ symbol?: string; price?: number | null }> } | null) => {
        if (cancelled) return
        const map: Record<string, number> = {}
        if (Array.isArray(data?.assets)) {
          for (const a of data.assets) {
            if (a?.symbol && typeof a.price === 'number' && a.price > 0) {
              map[a.symbol.toUpperCase().split(' ')[0]] = a.price
            }
          }
        }
        const built = buildCandidates(map, markets)
        setCandidates(built)
        setSelected(new Set(built.map((c) => c.id)))
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingPrices(false)
      })
    return () => {
      cancelled = true
    }
  }, [markets])

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const chosen = candidates.filter((c) => selected.has(c.id))
  const totalSeedUsdc = chosen.length * seedPerSide * 2
  const wrongChain = chainId !== ARC_CHAIN_ID
  const busy = progress !== null

  const handleRunBatch = async () => {
    if (!MARKET_ADDRESS || !address || !publicClient || chosen.length === 0) return

    try {
      if (seedPerSide > 0) {
        setProgress(`Approving ${totalSeedUsdc} USDC total seed...`)
        const totalRaw = parseUnits(String(totalSeedUsdc), 6)
        const approveHash = await writeContractAsync({
          address: USDC_ADDRESS,
          abi: erc20Abi,
          functionName: 'approve',
          args: [MARKET_ADDRESS, totalRaw],
          chainId: ARC_CHAIN_ID,
        })
        await publicClient.waitForTransactionReceipt({ hash: approveHash })
      }

      const nextCount = (await publicClient.readContract({
        address: MARKET_ADDRESS,
        ...market,
        functionName: 'marketCount',
      })) as bigint
      let nextMarketId = nextCount

      const sideRaw = seedPerSide > 0 ? parseUnits(String(seedPerSide), 6) : 0n

      for (let i = 0; i < chosen.length; i++) {
        const item = chosen[i]
        setProgress(`Creating ${item.symbol} (${i + 1}/${chosen.length})...`)
        const createHash = await writeContractAsync({
          address: MARKET_ADDRESS,
          ...market,
          functionName: 'createMarket',
          args: [item.question, BigInt(item.closeUnix)],
          chainId: ARC_CHAIN_ID,
        })
        await publicClient.waitForTransactionReceipt({ hash: createHash })

        if (sideRaw > 0n) {
          setProgress(`Seeding YES on ${item.symbol} (${i + 1}/${chosen.length})...`)
          const yesHash = await writeContractAsync({
            address: MARKET_ADDRESS,
            ...market,
            functionName: 'bet',
            args: [nextMarketId, true, sideRaw],
            chainId: ARC_CHAIN_ID,
          })
          await publicClient.waitForTransactionReceipt({ hash: yesHash })

          setProgress(`Seeding NO on ${item.symbol} (${i + 1}/${chosen.length})...`)
          const noHash = await writeContractAsync({
            address: MARKET_ADDRESS,
            ...market,
            functionName: 'bet',
            args: [nextMarketId, false, sideRaw],
            chainId: ARC_CHAIN_ID,
          })
          await publicClient.waitForTransactionReceipt({ hash: noHash })
        }

        nextMarketId += 1n
      }

      toast.success(`${chosen.length} daily markets created!`)
      onDone()
      onClose()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Batch creation interrupted'
      if (!msg.toLowerCase().includes('rejected')) toast.error(msg)
    } finally {
      setProgress(null)
    }
  }
  return (
    <div className="space-y-4">
      <div className="glass-inner rounded-2xl p-3 text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>
        <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent)' }}>
          <CalendarClock className="size-3.5" />
          <span>50/50 Daily Up/Down Schedule (BRT / UTC)</span>
        </div>
        <p className="mt-1">
          • <strong>Crypto &amp; RWA (24/7):</strong> Bets close <strong>19:00 BRT</strong> · Result at{' '}
          <strong>21:00 BRT (00:00 UTC)</strong>.
        </p>
        <p className="mt-0.5">
          • <strong>US Equities / NVDA (Mon–Fri, incl. Fridays):</strong> Bets close <strong>16:00 BRT</strong> ·
          Result at <strong>18:00 BRT (21:00 UTC)</strong>.
        </p>
      </div>

      {loadingPrices ? (
        <div className="flex items-center justify-center gap-2 py-8 text-sm" style={{ color: 'var(--muted)' }}>
          <Loader2 className="size-4 animate-spin" /> Fetching live prices...
        </div>
      ) : candidates.length === 0 ? (
        <p className="py-6 text-center text-sm" style={{ color: 'var(--muted)' }}>
          All daily markets for today are already created!
        </p>
      ) : (
        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
          {candidates.map((c) => {
            const active = selected.has(c.id)
            return (
              <button
                key={c.id}
                type="button"
                disabled={busy}
                onClick={() => toggle(c.id)}
                className="flex w-full items-start gap-3 rounded-2xl p-3 text-left transition-colors"
                style={{
                  background: active ? 'var(--surface-strong)' : 'var(--surface)',
                  border: active ? '1px solid var(--border-strong)' : '1px solid var(--border)',
                }}
              >
                <span
                  className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded"
                  style={{
                    background: active ? 'var(--accent)' : 'transparent',
                    border: active ? 'none' : '1px solid var(--subtle)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  {active && <Check className="size-3 stroke-[3]" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold leading-snug sm:text-sm" style={{ color: 'var(--ink)' }}>
                    {c.question}
                  </p>
                  <p className="mt-1 text-[11px]" style={{ color: 'var(--subtle)' }}>
                    {c.scheduleLabel}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      )}

      <div>
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]" style={{ color: 'var(--subtle)' }}>
          Seed per side (USDC)
        </span>
        <div className="grid grid-cols-4 gap-2">
          {SEED_OPTIONS.map((amt) => {
            const active = seedPerSide === amt
            return (
              <button
                key={amt}
                type="button"
                disabled={busy}
                onClick={() => setSeedPerSide(amt)}
                className="min-h-10 rounded-xl text-xs font-bold tabular-nums transition-colors"
                style={{
                  background: active ? 'var(--accent)' : 'var(--surface-strong)',
                  color: active ? 'var(--accent-ink)' : 'var(--ink-2)',
                }}
              >
                {amt === 0 ? 'No seed' : `$${amt}`}
              </button>
            )
          })}
        </div>
        {chosen.length > 0 && (
          <p className="mt-2 text-xs tabular-nums" style={{ color: 'var(--subtle)' }}>
            Total seed: <strong>{totalSeedUsdc} USDC</strong> ({chosen.length} markets)
          </p>
        )}
      </div>

      <button
        type="button"
        disabled={!wrongChain && (chosen.length === 0 || busy)}
        onClick={wrongChain ? () => switchChain({ chainId: ARC_CHAIN_ID }) : handleRunBatch}
        className="btn-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold disabled:opacity-40"
      >
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
        <span>{wrongChain ? 'Switch to Base' : progress ?? `Create ${chosen.length} markets`}</span>
      </button>
    </div>
  )
}
