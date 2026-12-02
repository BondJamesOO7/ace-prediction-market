import { useEffect, useRef, useState } from 'react'
import { ConnectKitButton } from 'connectkit'
import { Loader2, Search, TriangleAlert, X } from 'lucide-react'
import { AceLogo } from './components/AceLogo'
import { BetSheet } from './components/BetSheet'
import { CreateSheet } from './components/CreateSheet'
import { Footer } from './components/Footer'
import { HowItWorksModal } from './components/HowItWorksModal'
import { LanguageSelector } from './components/LanguageSelector'
import { LiveMarketData } from './components/LiveMarketData'
import { MarketCard } from './components/MarketCard'
import { RoadmapModal } from './components/RoadmapModal'
import { ThemeToggle } from './components/ThemeToggle'
import { WalletPanel } from './components/WalletPanel'
import { useMarkets } from './hooks/useMarkets'
import { useNow } from './hooks/useNow'
import { ARC_CHAIN, IS_TESTNET, MARKET_ADDRESS, getStatus, type MarketView } from './lib/market'

type Filter = 'all' | 'open' | 'pending' | 'settled' | 'mine'
type Category = 'all' | 'crypto' | 'rwa' | 'economy' | 'sports' | 'politics'

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All Topics' },
  { id: 'crypto', label: 'Crypto' },
  { id: 'rwa', label: 'RWA' },
  { id: 'economy', label: 'Economy' },
  { id: 'sports', label: 'Sports' },
  { id: 'politics', label: 'Politics' },
]

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Open' },
  { id: 'pending', label: 'Needs result' },
  { id: 'settled', label: 'Settled' },
  { id: 'mine', label: 'My bets' },
]

function getMarketText(market: MarketView): string {
  const record = market as unknown as Record<string, unknown>
  for (const key of ['question', 'title', 'prompt', 'description', 'name']) {
    if (typeof record[key] === 'string') return record[key]
  }
  return ''
}

function detectCategory(text: string): Exclude<Category, 'all'> {
  const q = text.toLowerCase()
  if (/\b(paxg|xaut|gold|ondo|link|chainlink|rwa|treasur|tokenized|buidl)\b/.test(q)) return 'rwa'
  if (/\b(fed|cpi|inflation|gdp|rate|nasdaq|s&p|nvda|aapl|tsla|mstr|coin|stock|economy)\b/.test(q)) return 'economy'
  if (/\b(fifa|world cup|champions|premier|brasileir|nba|nfl|ufc|f1|match|goal|fc|united|madrid|barcelona)\b/.test(q)) return 'sports'
  if (/\b(election|president|senate|congress|vote|trump|politic|minister|governor)\b/.test(q)) return 'politics'
  return 'crypto'
}

export default function App() {
  const now = useNow()
  const { markets, total, owner, isLoading, isError, refetchAll } = useMarkets()
  const [category, setCategory] = useState<Category>('all')
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')
  const [creating, setCreating] = useState(false)
  const [bet, setBet] = useState<{ market: MarketView; isYes: boolean } | null>(null)
  const lastDailyRefreshDay = useRef<string>('')

  useEffect(() => {
    const d = new Date(now * 1000)
    const utcHour = d.getUTCHours()
    const utcMinute = d.getUTCMinutes()
    const utcDayKey = `${d.getUTCFullYear()}-${d.getUTCMonth()}-${d.getUTCDate()}`

    if (utcHour === 0 && utcMinute >= 5 && lastDailyRefreshDay.current !== utcDayKey) {
      lastDailyRefreshDay.current = utcDayKey
      refetchAll()
      return
    }

    const hasAwaiting = markets.some((m) => getStatus(m, now) === 'awaiting')
    if (hasAwaiting && utcHour === 0 && utcMinute <= 15 && now % 15 === 0) {
      refetchAll()
    }
  }, [now, markets, refetchAll])

  function matchesFilter(m: MarketView, targetFilter: Filter) {
    const status = getStatus(m, now)
    if (targetFilter === 'open') return status === 'open'
    if (targetFilter === 'pending') return status === 'awaiting'
    if (targetFilter === 'settled') return status === 'resolved' || status === 'refund'
    if (targetFilter === 'mine') return m.yesStake > 0n || m.noStake > 0n
    return true
  }

  const query = search.trim().toLowerCase()
  const searchedMarkets = query ? markets.filter((m) => getMarketText(m).toLowerCase().includes(query)) : markets

  const categoryCounts: Record<Category, number> = {
    all: searchedMarkets.length,
    crypto: searchedMarkets.filter((m) => detectCategory(getMarketText(m)) === 'crypto').length,
    rwa: searchedMarkets.filter((m) => detectCategory(getMarketText(m)) === 'rwa').length,
    economy: searchedMarkets.filter((m) => detectCategory(getMarketText(m)) === 'economy').length,
    sports: searchedMarkets.filter((m) => detectCategory(getMarketText(m)) === 'sports').length,
    politics: searchedMarkets.filter((m) => detectCategory(getMarketText(m)) === 'politics').length,
  }

  const categoryMarkets =
    category === 'all' ? searchedMarkets : searchedMarkets.filter((m) => detectCategory(getMarketText(m)) === category)

  const visible = categoryMarkets.filter((m) => matchesFilter(m, filter))

  const counts: Record<Filter, number> = {
    all: categoryMarkets.length,
    open: categoryMarkets.filter((m) => matchesFilter(m, 'open')).length,
    pending: categoryMarkets.filter((m) => matchesFilter(m, 'pending')).length,
    settled: categoryMarkets.filter((m) => matchesFilter(m, 'settled')).length,
    mine: categoryMarkets.filter((m) => matchesFilter(m, 'mine')).length,
  }

  return (
    <div className="mx-auto min-h-dvh max-w-6xl px-4 pb-12 pt-6">
      <header className="mb-8 flex flex-col items-center justify-center gap-4 text-center">
        <div className="flex flex-col items-center gap-3.5 sm:flex-row sm:text-left">
          <div
            className="flex size-16 shrink-0 items-center justify-center rounded-2xl p-1.5 shadow-md sm:size-[72px]"
            style={{
              background: 'linear-gradient(145deg, #071947 0%, #03091a 100%)',
              border: '1.5px solid rgba(0, 82, 255, 0.45)',
            }}
          >
            <AceLogo className="size-full" />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
              <h1 className="display text-balance text-3xl font-bold sm:text-4xl">Ace Prediction Market</h1>
              {IS_TESTNET && (
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider"
                  style={{
                    background: 'rgba(245, 158, 11, 0.16)',
                    color: '#f59e0b',
                    border: '1px solid rgba(245, 158, 11, 0.35)',
                  }}
                >
                  Testnet Beta
                </span>
              )}
            </div>
            <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
              Bet USDC on YES or NO. Winners share the losing side&apos;s pool.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <RoadmapModal />
          <HowItWorksModal />
          <ThemeToggle />
          <LanguageSelector />
          <ConnectKitButton />
        </div>
      </header>
      <LiveMarketData />
      {!MARKET_ADDRESS && (
        <div className="glass mb-6 flex items-start gap-3 rounded-2xl p-4 text-sm" style={{ borderColor: 'var(--danger)' }}>
          <TriangleAlert className="mt-0.5 size-4 shrink-0" style={{ color: 'var(--danger)' }} />
          <span>Contract address missing. Set VITE_MARKET_ADDRESS in .env and restart the dev server.</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <WalletPanel markets={markets} total={total} onCreate={() => setCreating(true)} />

        <main>
          <div className="mb-3 flex gap-1.5 overflow-x-auto border-b pb-2.5" style={{ borderColor: 'var(--border)' }} role="tablist" aria-label="Market categories">
            {CATEGORIES.map((c) => {
              const isSelected = category === c.id
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCategory(c.id)}
                  className="flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold tracking-wide transition-colors sm:text-sm"
                  style={{
                    background: isSelected ? 'var(--surface-strong)' : 'transparent',
                    color: isSelected ? 'var(--accent)' : 'var(--muted)',
                    border: isSelected ? '1px solid var(--border-strong)' : '1px solid transparent',
                  }}
                >
                  <span>{c.label}</span>
                  <span className="text-[11px] opacity-70 tabular-nums">{categoryCounts[c.id]}</span>
                </button>
              )
            })}
          </div>

          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search markets..."
              aria-label="Search markets"
              className="h-10 w-full rounded-full pl-10 pr-9 text-sm outline-none transition-colors"
              style={{ background: 'var(--surface)', color: 'var(--ink)', border: '1px solid var(--border)' }}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 transition-opacity hover:opacity-75"
                style={{ color: 'var(--muted)' }}
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div className="mb-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter markets">
            {FILTERS.map((f) => {
              const isSelected = filter === f.id
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(f.id)}
                  className="flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors"
                  style={{
                    background: isSelected ? 'var(--accent)' : 'var(--surface)',
                    color: isSelected ? 'var(--accent-ink)' : 'var(--ink-2)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <span>{f.label}</span>
                  <span
                    className="rounded-full px-1.5 py-0.5 text-xs tabular-nums"
                    style={{ background: isSelected ? 'rgba(255, 255, 255, 0.2)' : 'rgba(128, 128, 128, 0.15)' }}
                  >
                    {counts[f.id]}
                  </span>
                </button>
              )
            })}
          </div>

          {isLoading && (
            <div className="glass flex items-center justify-center gap-2 rounded-3xl p-10 text-sm" style={{ color: 'var(--muted)' }}>
              <Loader2 className="size-4 animate-spin" /> Loading markets from {ARC_CHAIN.name}...
            </div>
          )}

          {isError && !isLoading && (
            <div className="glass rounded-3xl p-6 text-sm" style={{ color: 'var(--muted)' }}>
              Could not load markets. Check your connection and{' '}
              <button onClick={refetchAll} className="font-semibold underline" style={{ color: 'var(--accent)' }}>
                try again
              </button>
              .
            </div>
          )}

          {!isLoading && !isError && visible.length === 0 && (
            <div className="glass rounded-3xl p-10 text-center">
              <p className="display text-xl font-semibold">{total === 0 ? 'No markets yet' : 'Nothing here'}</p>
              <p className="mx-auto mt-1 max-w-xs text-sm" style={{ color: 'var(--muted)' }}>
                {total === 0
                  ? 'Create the first market and let people bet on the answer.'
                  : query
                    ? `No markets found matching "${search}".`
                    : 'No markets in this category or filter yet — create one!'}
              </p>
            </div>
          )}

          <div className="space-y-4">
            {visible.map((m) => (
              <MarketCard
                key={m.id}
                data={m}
                now={now}
                owner={owner}
                onBet={(market, isYes) => setBet({ market, isYes })}
                onChanged={refetchAll}
              />
            ))}
          </div>
        </main>
      </div>

      <Footer />
      <CreateSheet open={creating} onClose={() => setCreating(false)} onDone={refetchAll} />
      <BetSheet
        market={bet?.market ?? null}
        isYes={bet?.isYes ?? true}
        onClose={() => setBet(null)}
        onPlaced={refetchAll}
      />
    </div>
  )
}
