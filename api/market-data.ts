import type { VercelRequest, VercelResponse } from '@vercel/node'

const ASSETS = [
  { id: 'bitcoin', symbol: 'BTC', cmc: 'BTC' },
  { id: 'ethereum', symbol: 'ETH', cmc: 'ETH' },
  { id: 'solana', symbol: 'SOL', cmc: 'SOL' },
  { id: 'hyperliquid', symbol: 'HYPE', cmc: 'HYPE' },
  { id: 'pax-gold', symbol: 'PAXG (Gold)', cmc: 'PAXG' },
  { id: 'ondo-finance', symbol: 'ONDO', cmc: 'ONDO' },
]

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (compatible; AcePredictionMarket/1.0)',
  Accept: 'application/json',
}

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=120')

  const prices: Record<string, { price: number; change24h: number | null }> = {}

  // 1. CoinGecko
  try {
    const ids = ASSETS.map((a) => a.id).join(',')
    const r = await fetch(
      `https://coingecko.com{ids}&vs_currencies=usd&include_24hr_change=true`,
      { headers: HEADERS },
    )
    if (r.ok) {
      const json = (await r.json()) as Record<string, { usd?: number; usd_24h_change?: number }>
      for (const a of ASSETS) {
        const d = json[a.id]
        if (d && typeof d.usd === 'number') {
          prices[a.id] = {
            price: d.usd,
            change24h: typeof d.usd_24h_change === 'number' ? d.usd_24h_change : null,
          }
        }
      }
    }
  } catch { /* fallback */ }

  // 2. DeFiLlama fallback
  if (Object.keys(prices).length < ASSETS.length) {
    try {
      const coins = ASSETS.map((a) => `coingecko:${a.id}`).join(',')
      const r = await fetch(`https://llama.fi{coins}`, { headers: HEADERS })
      if (r.ok) {
        const json = (await r.json()) as { coins?: Record<string, { price?: number }> }
        for (const a of ASSETS) {
          const p = json.coins?.[`coingecko:${a.id}`]?.price
          if (typeof p === 'number' && !prices[a.id]) {
            prices[a.id] = { price: p, change24h: null }
          }
        }
      }
    } catch { /* fallback */ }
  }

  // 3. CoinMarketCap fallback (usando CMC_API_KEY da Vercel)
  const cmcKey = process.env.CMC_API_KEY
  if (cmcKey && Object.keys(prices).length < ASSETS.length) {
    try {
      const syms = ASSETS.map((a) => a.cmc).join(',')
      const r = await fetch(
        `https://coinmarketcap.com{syms}&convert=USD`,
        { headers: { ...HEADERS, 'X-CMC_PRO_API_KEY': cmcKey } },
      )
      if (r.ok) {
        const json = (await r.json()) as {
          data?: Record<string, { quote?: { USD?: { price?: number; percent_change_24h?: number } } }>
        }
        for (const a of ASSETS) {
          const q = json.data?.[a.cmc]?.quote?.USD
          if (q && typeof q.price === 'number' && !prices[a.id]) {
            prices[a.id] = {
              price: q.price,
              change24h: typeof q.percent_change_24h === 'number' ? q.percent_change_24h : null,
            }
          }
        }
      }
    } catch { /* ignore */ }
  }

  // 4. Base TVL & Stablecoins
  let baseTvl: number | null = null
  let baseStablecoins: number | null = null

  try {
    const r = await fetch('https://llama.fi', { headers: HEADERS })
    if (r.ok) {
      const chains = (await r.json()) as Array<{ name?: string; tvl?: number }>
      const base = chains.find((c) => c.name?.toLowerCase() === 'base')
      if (typeof base?.tvl === 'number') baseTvl = base.tvl
    }
  } catch { /* ignore */ }

  try {
    const r = await fetch('https://llama.fi', { headers: HEADERS })
    if (r.ok) {
      const stables = (await r.json()) as Array<{
        name?: string
        totalCirculatingUSD?: { peggedUSD?: number }
      }>
      const base = stables.find((c) => c.name?.toLowerCase() === 'base')
      const val = base?.totalCirculatingUSD?.peggedUSD
      if (typeof val === 'number') baseStablecoins = val
    }
  } catch { /* ignore */ }

  return res.status(200).json({
    assets: ASSETS.map((a) => ({
      symbol: a.symbol,
      price: prices[a.id]?.price ?? null,
      change24h: prices[a.id]?.change24h ?? null,
    })),
    baseTvl,
    baseStablecoins,
  })
}
