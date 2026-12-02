import type { VercelRequest, VercelResponse } from '@vercel/node'

const ASSETS = [
  { id: 'bitcoin', symbol: 'BTC', cmc: 'BTC', kraken: 'XXBTZUSD' },
  { id: 'ethereum', symbol: 'ETH', cmc: 'ETH', kraken: 'XETHZUSD' },
  { id: 'solana', symbol: 'SOL', cmc: 'SOL', kraken: 'SOLUSD' },
  { id: 'hyperliquid', symbol: 'HYPE', cmc: 'HYPE', kraken: null },
  { id: 'pax-gold', symbol: 'PAXG (Gold)', cmc: 'PAXG', kraken: 'PAXGUSD' },
  { id: 'ondo-finance', symbol: 'ONDO', cmc: 'ONDO', kraken: 'ONDOUSD' },
  { id: 'chainlink', symbol: 'LINK', cmc: 'LINK', kraken: 'LINKUSD' },
]

function buildUrl(parts: string[], path: string): string {
  return `https://${parts.join('.')}${path}`
}

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60')

  const prices: Record<string, { price: number; change24h: number | null }> = {}

  // 1. DeFiLlama
  try {
    const coins = ASSETS.map((a) => `coingecko:${a.id}`).join(',')
    const r = await fetch(buildUrl(['coins', 'llama', 'fi'], `/prices/current/${coins}`))
    if (r.ok) {
      const json = (await r.json()) as { coins?: Record<string, { price?: number }> }
      for (const a of ASSETS) {
        const p = json.coins?.[`coingecko:${a.id}`]?.price
        if (typeof p === 'number' && p > 0) {
          prices[a.id] = { price: p, change24h: null }
        }
      }
    }
  } catch { /* next */ }

  // 2. Kraken (preço + variação 24h)
  try {
    const pairs = ASSETS.filter((a) => a.kraken).map((a) => a.kraken).join(',')
    const r = await fetch(buildUrl(['api', 'kraken', 'com'], `/0/public/Ticker?pair=${pairs}`))
    if (r.ok) {
      const json = (await r.json()) as {
        result?: Record<string, { c?: [string, string]; o?: string }>
      }
      if (json.result) {
        for (const a of ASSETS) {
          if (!a.kraken) continue
          const entry =
            json.result[a.kraken] ??
            Object.entries(json.result).find(([k]) => k.includes(a.cmc))?.[1]
          const last = Number(entry?.c?.[0])
          const open = Number(entry?.o)
          if (Number.isFinite(last) && last > 0) {
            const chg = Number.isFinite(open) && open > 0 ? ((last - open) / open) * 100 : null
            prices[a.id] = {
              price: last,
              change24h: chg ?? prices[a.id]?.change24h ?? null,
            }
          }
        }
      }
    }
  } catch { /* next */ }

  // 3. CoinMarketCap
  const cmcKey = process.env.CMC_API_KEY?.trim()
  if (cmcKey) {
    try {
      const syms = ASSETS.map((a) => a.cmc).join(',')
      const r = await fetch(
        buildUrl(
          ['pro-api', 'coinmarketcap', 'com'],
          `/v1/cryptocurrency/quotes/latest?symbol=${syms}&convert=USD`,
        ),
        { headers: { 'X-CMC_PRO_API_KEY': cmcKey } },
      )
      if (r.ok) {
        const json = (await r.json()) as {
          data?: Record<string, { quote?: { USD?: { price?: number; percent_change_24h?: number } } }>
        }
        for (const a of ASSETS) {
          const q = json.data?.[a.cmc]?.quote?.USD
          if (q && typeof q.price === 'number' && q.price > 0) {
            prices[a.id] = {
              price: prices[a.id]?.price ?? q.price,
              change24h:
                typeof q.percent_change_24h === 'number'
                  ? q.percent_change_24h
                  : prices[a.id]?.change24h ?? null,
            }
          }
        }
      }
    } catch { /* next */ }
  }

  // 4. Base TVL & Stablecoins
  let baseTvl: number | null = null
  let baseStablecoins: number | null = null

  try {
    const r = await fetch(buildUrl(['api', 'llama', 'fi'], '/v2/chains'))
    if (r.ok) {
      const chains = (await r.json()) as Array<{ name?: string; tvl?: number }>
      const base = chains.find((c) => c.name?.toLowerCase() === 'base')
      if (typeof base?.tvl === 'number') baseTvl = base.tvl
    }
  } catch { /* ignore */ }

  try {
    const r = await fetch(buildUrl(['stablecoins', 'llama', 'fi'], '/stablecoinchains'))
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
