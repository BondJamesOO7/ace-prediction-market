import type { VercelRequest, VercelResponse } from '@vercel/node'

const ASSETS = [
  { id: 'bitcoin', symbol: 'BTC', cmc: 'BTC', binance: 'BTCUSDT' },
  { id: 'ethereum', symbol: 'ETH', cmc: 'ETH', binance: 'ETHUSDT' },
  { id: 'solana', symbol: 'SOL', cmc: 'SOL', binance: 'SOLUSDT' },
  { id: 'hyperliquid', symbol: 'HYPE', cmc: 'HYPE', binance: null },
  { id: 'pax-gold', symbol: 'PAXG (Gold)', cmc: 'PAXG', binance: 'PAXGUSDT' },
  { id: 'ondo-finance', symbol: 'ONDO', cmc: 'ONDO', binance: 'ONDOUSDT' },
]

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60')

  const prices: Record<string, { price: number; change24h: number | null }> = {}

  // 1. DeFiLlama (cobre todos os 6 incluindo HYPE sem API key)
  try {
    const coins = ASSETS.map((a) => `coingecko:${a.id}`).join(',')
    const r = await fetch(`https://llama.fi{coins}`)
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

  // 2. Binance 24h ticker (preço + variação 24h)
  try {
    const symbols = ASSETS.filter((a) => a.binance).map((a) => `"${a.binance}"`).join(',')
    const r = await fetch(`https://binance.com[${symbols}]`)
    if (r.ok) {
      const list = (await r.json()) as Array<{
        symbol?: string
        lastPrice?: string
        priceChangePercent?: string
      }>
      for (const a of ASSETS) {
        if (!a.binance) continue
        const hit = list.find((item) => item.symbol === a.binance)
        if (hit?.lastPrice) {
          const p = Number(hit.lastPrice)
          const chg = Number(hit.priceChangePercent)
          if (Number.isFinite(p) && p > 0) {
            prices[a.id] = {
              price: p,
              change24h: Number.isFinite(chg) ? chg : prices[a.id]?.change24h ?? null,
            }
          }
        }
      }
    }
  } catch { /* next */ }

  // 3. CoinMarketCap (preenche variação 24h do HYPE e qualquer faltante)
  const cmcKey = process.env.CMC_API_KEY?.trim()
  if (cmcKey) {
    try {
      const syms = ASSETS.map((a) => a.cmc).join(',')
      const r = await fetch(
        `https://coinmarketcap.com{syms}&convert=USD`,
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
              change24h: typeof q.percent_change_24h === 'number' ? q.percent_change_24h : prices[a.id]?.change24h ?? null,
            }
          }
        }
      }
    } catch { /* next */ }
  }

  // 4. Base TVL & Stablecoins via DeFiLlama
  let baseTvl: number | null = null
  let baseStablecoins: number | null = null

  try {
    const r = await fetch('https://llama.fi')
    if (r.ok) {
      const chains = (await r.json()) as Array<{ name?: string; tvl?: number }>
      const base = chains.find((c) => c.name?.toLowerCase() === 'base')
      if (typeof base?.tvl === 'number') baseTvl = base.tvl
    }
  } catch { /* ignore */ }

  try {
    const r = await fetch('https://llama.fi')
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
