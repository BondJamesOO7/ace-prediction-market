import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ConnectKitButton } from 'connectkit'
import { ChevronDown, Search, TriangleAlert, X } from 'lucide-react'
import { AceLogo } from './components/AceLogo'
import { BetSheet } from './components/BetSheet'
import { CreateSheet } from './components/CreateSheet'
import { Footer } from './components/Footer'
import { HowItWorksModal } from './components/HowItWorksModal'
import { LanguageSelector } from './components/LanguageSelector'
import { LiveMarketData } from './components/LiveMarketData'
import { MarketCard } from './components/MarketCard'
import { MobileAppModal } from './components/MobileAppModal'
import { MobileDock } from './components/MobileDock'
import { RoadmapModal } from './components/RoadmapModal'
import { ThemeToggle } from './components/ThemeToggle'
import { TodayMarketsSheet } from './components/TodayMarketsSheet'
import { WalletPanel } from './components/WalletPanel'
import { WelcomeScreen } from './components/WelcomeScreen'
import { useMarkets } from './hooks/useMarkets'
import { useNow } from './hooks/useNow'
import { ARC_CHAIN, IS_TESTNET, MARKET_ADDRESS, getStatus, type MarketView } from './lib/market'

type Filter = 'all' | 'open' | 'pending' | 'settled' | 'mine'
type Category = 'all' | 'crypto' | 'rwa' | 'economy' | 'sports' | 'politics'

const HIDDEN_MARKET_IDS = new Set<number>([1, 2, 21, 24, 25, 26, 27])

interface AssetSubFilter {
  id: string
  name: string
  ticker: string
  category: Exclude<Category, 'all'>
  pattern: RegExp
  icon: ReactNode
}

const ASSET_SUBFILTERS: AssetSubFilter[] = [
  {
    id: 'btc',
    name: 'Bitcoin',
    ticker: 'BTC',
    category: 'crypto',
    pattern: /\b(btc|bitcoin)\b/i,
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 shrink-0">
        <circle cx="16" cy="16" r="15" fill="#F7931A" />
        <path
          d="M20.9 14.3c.3-2-1.2-3.1-3.3-3.8l.7-2.7-1.6-.4-.7 2.6c-.4-.1-.9-.2-1.3-.3l.7-2.6-1.6-.4-.7 2.7c-.4-.1-.7-.2-1-.2l-2.3-.6-.4 1.7s1.2.3 1.2.3c.7.2.8.6.8 1l-.8 3.2c.1 0 .1 0 .2.1l-.2-.1-1.1 4.5c-.1.2-.3.5-.8.4 0 0-1.2-.3-1.2-.3l-.8 1.9 2.1.5c.4.1.8.2 1.2.3l-.7 2.7 1.6.4.7-2.7c.4.1.9.2 1.3.3l-.7 2.7 1.6.4.7-2.7c2.8.5 4.9.3 5.8-2.2.7-2-.1-3.2-1.5-3.9 1.1-.3 1.9-1 2.1-2.5Zm-3.8 5.3c-.5 2-3.9.9-5 .7l.9-3.6c1.1.3 4.6.8 4.1 2.9Zm.5-5.3c-.5 1.8-3.3.9-4.2.7l.8-3.2c.9.2 3.9.6 3.4 2.5Z"
          fill="#FFF"
        />
      </svg>
    ),
  },
  {
    id: 'eth',
    name: 'Ethereum',
    ticker: 'ETH',
    category: 'crypto',
    pattern: /\b(eth|ethereum|base)\b/i,
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 shrink-0">
        <circle cx="16" cy="16" r="15" fill="#627EEA" />
        <path d="M16 6.8v6.8l5.7 2.5L16 6.8Z" fill="#C0CBF6" />
        <path d="M16 6.8 10.3 16.1l5.7-2.5V6.8Z" fill="#FFF" />
        <path d="M16 20.6v4.6l5.7-7.9-5.7 3.3Z" fill="#C0CBF6" />
        <path d="M16 25.2v-4.6l-5.7-3.3 5.7 7.9Z" fill="#FFF" />
      </svg>
    ),
  },
  {
    id: 'hype',
    name: 'Hyperliquid',
    ticker: 'HYPE',
    category: 'crypto',
    pattern: /\b(hype|hyperliquid)\b/i,
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 shrink-0">
        <circle cx="16" cy="16" r="15" fill="#0B2220" />
        <path
          d="M9.5 16c0-3.2 2.1-5.5 4.3-5.5 1.7 0 2.7 1.4 3.4 2.8.7 1.4 1.5 2.7 3 2.7 1.4 0 2.3-1.2 2.3-2.8 0 3.2-2.1 5.5-4.3 5.5-1.7 0-2.7-1.4-3.4-2.8-.7-1.4-1.5-2.7-3-2.7-1.4 0-2.3 1.2-2.3 2.8Z"
          fill="#50E3C2"
        />
      </svg>
    ),
  },
  {
    id: 'sol',
    name: 'Solana',
    ticker: 'SOL',
    category: 'crypto',
    pattern: /\b(sol|solana)\b/i,
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 shrink-0">
        <circle cx="16" cy="16" r="15" fill="#141824" />
        <path d="M10.5 11.2h12.2l-1.9 2.2H8.6l1.9-2.2Z" fill="#14F195" />
        <path d="M8.6 14.9h12.2l1.9 2.2H10.5l-1.9-2.2Z" fill="#00C2FF" />
        <path d="M10.5 18.6h12.2l-1.9 2.2H8.6l1.9-2.2Z" fill="#9945FF" />
      </svg>
    ),
  },
  {
    id: 'paxg',
    name: 'PAXG (Gold)',
    ticker: 'PAXG',
    category: 'rwa',
    pattern: /\b(paxg|xaut|gold)\b/i,
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 shrink-0">
        <circle cx="16" cy="16" r="15" fill="#EAB308" />
        <path d="M10 20.5h12l-1.8-4.5h-8.4L10 20.5Zm2.4-6h7.2l-1.5-3.8h-4.2l-1.5 3.8Z" fill="#FFF" />
      </svg>
    ),
  },
  {
    id: 'ondo',
    name: 'Ondo Finance',
    ticker: 'ONDO',
    category: 'rwa',
    pattern: /\b(ondo)\b/i,
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 shrink-0">
        <circle cx="16" cy="16" r="15" fill="#0F172A" />
        <circle cx="16" cy="16" r="7" fill="none" stroke="#38BDF8" strokeWidth="2.8" />
      </svg>
    ),
  },
  {
    id: 'link',
    name: 'Chainlink',
    ticker: 'LINK',
    category: 'rwa',
    pattern: /\b(link|chainlink)\b/i,
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 shrink-0">
        <circle cx="16" cy="16" r="15" fill="#2A5ADA" />
        <path
          d="m16 8.2 6.6 3.8v7.6L16 23.4l-6.6-3.8V12L16 8.2Z"
          fill="none"
          stroke="#FFF"
          strokeWidth="2.6"
        />
      </svg>
    ),
  },
  {
    id: 'nvda',
    name: 'NVIDIA',
    ticker: 'NVDA',
    category: 'economy',
    pattern: /\b(nvda|nvidia)\b/i,
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 shrink-0">
        <circle cx="16" cy="16" r="15" fill="#76B900" />
        <text x="16" y="20" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">
          NVDA
        </text>
      </svg>
    ),
  },
]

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

const PAGE_SIZE = 12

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
  const [entered, setEntered] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.sessionStorage.getItem('ace_entered') === '1'
  })
  const [category, setCategory] = useState<Category>('all')
  const [selectedAsset, setSelectedAsset] = useState<string>('all')
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE)
  const [creating, setCreating] = useState(false)
  const [creatingToday, setCreatingToday] = useState(false)
  const [bet, setBet] = useState<{ market: MarketView; isYes: boolean } | null>(null)
  const [showRulesTip, setShowRulesTip] = useState(false)
  const lastDailyRefreshDay = useRef<string>('')
  const lastAutoResolveAt = useRef<number>(0)
  const [hiddenIds, setHiddenIds] = useState<Set<number>>(() => new Set(HIDDEN_MARKET_IDS))

  useEffect(() => {
    const id = 'ace-custom-fonts'
    if (!document.getElementById(id)) {
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = `https://${['fonts', 'googleapis', 'com'].join('.')}/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap`
      document.head.appendChild(link)
    }
  }, [])

  const enterApp = () => {
    setEntered(true)
    try {
      window.sessionStorage.setItem('ace_entered', '1')
    } catch {}
  }

  useEffect(() => {
    fetch('/api/hidden-markets')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { hiddenIds?: number[] } | null) => {
        if (Array.isArray(data?.hiddenIds)) {
          setHiddenIds(new Set([...HIDDEN_MARKET_IDS, ...data.hiddenIds]))
        }
      })
      .catch(() => {})
  }, [])

  const awaitingSignature = markets
    .filter((m) => !hiddenIds.has(m.id + 1) && getStatus(m, now) === 'awaiting')
    .map((m) => m.id)
    .join(',')

  useEffect(() => {
    if (!awaitingSignature) return
    if (Date.now() - lastAutoResolveAt.current < 120_000) return
    lastAutoResolveAt.current = Date.now()

    fetch('/api/auto-resolve')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { resolvedCount?: number } | null) => {
        if ((data?.resolvedCount ?? 0) > 0) {
          refetchAll()
        }
      })
      .catch(() => {})
  }, [awaitingSignature, refetchAll])

  useEffect(() => {
    const d = new Date(now * 1000)
    const utcHour = d.getUTCHours()
    const utcMinute = d.getUTCMinutes()
    const utcDayKey = `${d.getUTCFullYear()}-${d.getUTCMonth()}-${d.getUTCDate()}`

    if (utcHour === 0 && utcMinute >= 2 && lastDailyRefreshDay.current !== utcDayKey) {
      lastDailyRefreshDay.current = utcDayKey
      refetchAll()
      return
    }

    if (awaitingSignature && now % 20 === 0) {
      refetchAll()
    }
  }, [now, awaitingSignature, refetchAll])

  function handleSelectCategory(nextCategory: Category) {
    setCategory(nextCategory)
    setSelectedAsset('all')
    setVisibleLimit(PAGE_SIZE)
  }

  function handleSelectAsset(assetId: string) {
    setSelectedAsset(assetId)
    setVisibleLimit(PAGE_SIZE)
  }

  function handleSelectFilter(nextFilter: Filter) {
    setFilter(nextFilter)
    setVisibleLimit(PAGE_SIZE)
  }

  function matchesFilter(m: MarketView, targetFilter: Filter) {
    const status = getStatus(m, now)
    if (targetFilter === 'open') return status === 'open'
    if (targetFilter === 'pending') return status === 'awaiting'
    if (targetFilter === 'settled') return status === 'resolved' || status === 'refund'
    if (targetFilter === 'mine') return m.yesStake > 0n || m.noStake > 0n
    return true
  }

  const orderedMarkets = [...markets]
    .filter((m) => !hiddenIds.has(m.id + 1))
    .sort((a, b) => b.id - a.id)

  const query = search.trim().toLowerCase()
  const searchedMarkets = query
    ? orderedMarkets.filter((m) => getMarketText(m).toLowerCase().includes(query))
    : orderedMarkets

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

  const availableSubAssets =
    category === 'all'
      ? []
      : ASSET_SUBFILTERS.filter((a) => a.category === category).map((asset) => ({
          ...asset,
          count: categoryMarkets.filter((m) => asset.pattern.test(getMarketText(m))).length,
        }))

  const activeAssetDef = availableSubAssets.find((a) => a.id === selectedAsset)
  const assetScopedMarkets = activeAssetDef
    ? categoryMarkets.filter((m) => activeAssetDef.pattern.test(getMarketText(m)))
    : categoryMarkets

  const visibleAll = assetScopedMarkets.filter((m) => matchesFilter(m, filter))
  const visible = visibleAll.slice(0, visibleLimit)
  const hasMore = visibleAll.length > visibleLimit

  const counts: Record<Filter, number> = {
    all: assetScopedMarkets.length,
    open: assetScopedMarkets.filter((m) => matchesFilter(m, 'open')).length,
    pending: assetScopedMarkets.filter((m) => matchesFilter(m, 'pending')).length,
    settled: assetScopedMarkets.filter((m) => matchesFilter(m, 'settled')).length,
    mine: assetScopedMarkets.filter((m) => matchesFilter(m, 'mine')).length,
  }

  if (!entered) {
    return <WelcomeScreen onEnter={enterApp} />
  }

  return (
    <div
      className="mx-auto min-h-dvh max-w-[1440px] px-4 pb-24 pt-6 md:pb-12"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <header className="mb-6 flex flex-col items-center justify-center gap-4 text-center">
        <button
          type="button"
          onClick={() => setEntered(false)}
          className="group flex flex-col items-center gap-4 text-center transition-all duration-200 hover:opacity-95 sm:flex-row sm:text-left"
        >
          <div className="transition-transform duration-300 group-hover:scale-105">
            <AceLogo className="shrink-0" style={{ width: 104, height: 104 }} />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
              <h1 className="display text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ace Prediction Market
              </h1>
              {IS_TESTNET && (
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider"
                  style={{
                    background: 'rgba(245, 158, 11, 0.14)',
                    color: '#f59e0b',
                    border: '1px solid rgba(245, 158, 11, 0.35)',
                  }}
                >
                  Testnet Beta
                </span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowRulesTip((v) => !v)
                }}
                title="Settlement & Payout Mechanics"
                className="inline-flex size-6 items-center justify-center rounded-full text-xs font-bold transition-colors hover:bg-white/10"
                style={{ border: '1px solid var(--border-strong)', color: 'var(--muted)' }}
              >
                ?
              </button>
            </div>
            <p className="mt-1 text-sm sm:text-base" style={{ color: 'var(--muted)' }}>
              Precision USDC prediction markets enforced by code. Winners share the losing pool.
            </p>
          </div>
        </button>

        {showRulesTip && (
          <div
            className="glass w-full max-w-2xl rounded-2xl px-4 py-3 text-left text-xs leading-relaxed"
            style={{ border: '1px solid var(--border-strong)', color: 'var(--ink-2)' }}
          >
            <strong style={{ color: 'var(--accent)' }}>On-Chain Parimutuel Rules:</strong> All stakes are locked in{' '}
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>USDC</span> on {ARC_CHAIN.name}. Once the
            oracle resolves the outcome, the winning side splits 100% of the losing pool proportionally.
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <RoadmapModal />
          <HowItWorksModal />
          <ThemeToggle />
          <MobileAppModal />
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
        <WalletPanel
          markets={markets}
          total={total}
          onCreate={() => setCreating(true)}
          onCreateToday={() => setCreatingToday(true)}
        />

        <main className="min-w-0">
          <div className="mb-3 flex gap-1.5 overflow-x-auto border-b pb-2.5" style={{ borderColor: 'var(--border)' }} role="tablist" aria-label="Market categories">
            {CATEGORIES.map((c) => {
              const isSelected = category === c.id
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(c.id)}
                  className="flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold tracking-wide transition-all duration-200 active:scale-95 sm:text-sm"
                  style={{
                    background: isSelected ? 'var(--surface-strong)' : 'transparent',
                    color: isSelected ? 'var(--accent)' : 'var(--muted)',
                    border: isSelected ? '1px solid var(--border-strong)' : '1px solid transparent',
                  }}
                >
                  <span>{c.label}</span>
                  <span
                    className="text-[11px] opacity-75 tabular-nums"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {categoryCounts[c.id]}
                  </span>
                </button>
              )
            })}
          </div>
          {availableSubAssets.length > 0 && (
            <div className="mb-3.5 flex flex-wrap gap-2" aria-label="Select asset">
              <button
                type="button"
                onClick={() => handleSelectAsset('all')}
                className="flex min-h-10 items-center gap-2 rounded-2xl px-3.5 py-1.5 text-xs font-bold transition-all duration-200 active:scale-95 sm:text-sm"
                style={{
                  background: selectedAsset === 'all' ? 'var(--accent)' : 'var(--surface)',
                  color: selectedAsset === 'all' ? 'var(--accent-ink)' : 'var(--ink)',
                  border: selectedAsset === 'all' ? '1px solid transparent' : '1px solid var(--border)',
                }}
              >
                <span>All {CATEGORIES.find((c) => c.id === category)?.label}</span>
                <span
                  className="rounded-full bg-white/15 px-1.5 py-0.5 text-[11px] tabular-nums"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {categoryMarkets.length}
                </span>
              </button>

              {availableSubAssets.map((asset) => {
                const isSelected = selectedAsset === asset.id
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => handleSelectAsset(asset.id)}
                    className="flex min-h-10 items-center gap-2 rounded-2xl px-3.5 py-1.5 text-xs font-bold transition-all duration-200 active:scale-95 sm:text-sm"
                    style={{
                      background: isSelected ? 'var(--accent)' : 'var(--surface)',
                      color: isSelected ? 'var(--accent-ink)' : 'var(--ink)',
                      border: isSelected ? '1px solid transparent' : '1px solid var(--border)',
                    }}
                  >
                    {asset.icon}
                    <span>{asset.name}</span>
                    <span
                      className="rounded-full px-1.5 py-0.5 text-[11px] tabular-nums"
                      style={{
                        background: isSelected ? 'rgba(255, 255, 255, 0.22)' : 'var(--surface-strong)',
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {asset.count}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setVisibleLimit(PAGE_SIZE)
              }}
              placeholder="Search markets..."
              aria-label="Search markets"
              className="h-10 w-full rounded-full pl-10 pr-9 text-sm outline-none transition-all duration-200"
              style={{ background: 'var(--surface)', color: 'var(--ink)', border: '1px solid var(--border)' }}
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setVisibleLimit(PAGE_SIZE)
                }}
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
                  onClick={() => handleSelectFilter(f.id)}
                  className="flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-all duration-200 active:scale-95"
                  style={{
                    background: isSelected ? 'var(--accent)' : 'var(--surface)',
                    color: isSelected ? 'var(--accent-ink)' : 'var(--ink-2)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <span>{f.label}</span>
                  <span
                    className="rounded-full px-1.5 py-0.5 text-xs tabular-nums"
                    style={{
                      background: isSelected ? 'rgba(255, 255, 255, 0.2)' : 'rgba(128, 128, 128, 0.15)',
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {counts[f.id]}
                  </span>
                </button>
              )
            })}
          </div>

          {isLoading && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2" aria-busy="true">
              <p className="sr-only">Loading markets from {ARC_CHAIN.name}...</p>
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="glass animate-pulse space-y-4 rounded-3xl p-6"
                  style={{ border: '1px solid var(--border)' }}
                  aria-hidden="true"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-24 rounded-full" style={{ background: 'var(--surface-strong)' }} />
                    <div className="h-4 w-32 rounded-full" style={{ background: 'var(--surface-strong)' }} />
                  </div>
                  <div className="space-y-2">
                    <div className="h-6 w-4/5 rounded-xl" style={{ background: 'var(--surface-strong)' }} />
                    <div className="h-6 w-2/5 rounded-xl" style={{ background: 'var(--surface-strong)' }} />
                  </div>
                  <div className="h-3 w-full rounded-full" style={{ background: 'var(--surface-strong)' }} />
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="h-12 rounded-2xl" style={{ background: 'var(--surface-strong)' }} />
                    <div className="h-12 rounded-2xl" style={{ background: 'var(--surface-strong)' }} />
                  </div>
                </div>
              ))}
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

          {(() => {
            const count = visible.length
            const useTwoByTwo = count <= 4
            const rem = count % 3

            return (
              <div
                className={
                  useTwoByTwo
                    ? 'grid grid-cols-1 gap-4 md:grid-cols-2'
                    : 'grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6'
                }
              >
                {visible.map((m, idx) => {
                  let colClass = 'h-full transition-transform duration-200 hover:-translate-y-0.5'

                  if (!useTwoByTwo) {
                    colClass += ' xl:col-span-2'
                    if (rem === 1 && idx === count - 1) {
                      colClass += ' xl:col-start-3'
                    } else if (rem === 2 && idx === count - 2) {
                      colClass += ' xl:col-start-2'
                    } else if (rem === 2 && idx === count - 1) {
                      colClass += ' xl:col-start-4'
                    }
                  }

                  return (
                    <div key={m.id} className={colClass}>
                      <MarketCard
                        data={m}
                        allMarkets={markets}
                        now={now}
                        owner={owner}
                        onBet={(market, isYes) => setBet({ market, isYes })}
                        onChanged={refetchAll}
                        onHidden={(id) => setHiddenIds((prev) => new Set([...prev, id]))}
                      />
                    </div>
                  )
                })}
              </div>
            )
          })()}

          {hasMore && (
            <div className="mt-6 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                className="glass-inner inline-flex min-h-11 items-center gap-2 rounded-2xl px-6 text-sm font-bold transition-all duration-200 hover:bg-white/10 active:scale-95"
                style={{ color: 'var(--ink)', border: '1px solid var(--border-strong)' }}
              >
                <span>Load more markets ({visibleAll.length - visible.length} remaining)</span>
                <ChevronDown className="size-4" />
              </button>
            </div>
          )}
        </main>
      </div>

      <Footer />
      <MobileDock
        activeFilter={filter}
        myBetsCount={counts.mine}
        onSelectFilter={(next) => handleSelectFilter(next)}
        onCreate={() => setCreating(true)}
        onOpenMobile={() => setEntered(false)}
      />
      <CreateSheet open={creating} onClose={() => setCreating(false)} onDone={refetchAll} />
      <TodayMarketsSheet
        open={creatingToday}
        markets={markets}
        onClose={() => setCreatingToday(false)}
        onDone={refetchAll}
      />
      <BetSheet
        market={bet?.market ?? null}
        isYes={bet?.isYes ?? true}
        onClose={() => setBet(null)}
        onPlaced={refetchAll}
      />
    </div>
  )
}
