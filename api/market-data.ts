import https from 'node:https'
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

const NYSE_ASSETS = [
  { id: 'nvda', symbol: 'NVDA', yahoo: 'NVDA' },
]

function buildUrl(parts: string[], path: string): string {
  return `https://${parts.join('.')}${path}`
}

const http1Agent = new https.Agent({ keepAlive: false, ALPNProtocols: ['http/1.1'] })

function http1Get(targetUrl: string, headers: Record<string, string> = {}): Promise<{ status: number; text: string }> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      targetUrl,
      {
        method: 'GET',
        agent: http1Agent,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; AceBot/1.0)',
          Accept: 'application/json',
          ...headers,
        },
        timeout: 6_000,
      },
      (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const nextUrl = new URL(res.headers.location, targetUrl).toString()
          res.resume()
          http1Get(nextUrl, headers).then(resolve, reject)
          return
        }
        const chunks: Buffer[] = []
        res.on('data', (chunk: Buffer) => chunks.push(chunk))
        res.on('end', () => resolve({ status: res.statusCode ?? 200, text: Buffer.concat(chunks).toString('utf8') }))
      },
    )
    req.on('timeout', () => req.destroy(new Error(`Timeout: ${targetUrl}`)))
    req.on('error', reject)
    req.end()
  })
}

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60')

  const prices: Record<string, { price: number; change24h: number | null; nyseOpen?: number | null }> = {}

  // 1. DeFiLlama
  try {
    const coins = ASSETS.map((a) => `coingecko:${a.id}`).join(',')
    const r = await http1Get(buildUrl(['coins', 'llama', 'fi'], `/prices/current/${coins}`))
    if (r.status >= 200 && r.status < 300) {
      const json = JSON.parse(r.text) as { coins?: Record<string, { price?: number }> }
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
    const r = await http1Get(buildUrl(['api', 'kraken', 'com'], `/0/public/Ticker?pair=${pairs}`))
    if (r.status >= 200 && r.status < 300) {
      const json = JSON.parse(r.text) as {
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

  // 3. Preço de abertura da Bolsa de NY (NYSE 14:30 UTC / 11:30 BRT) para NVDA e Ouro (PAXG)
  for (const nyse of NYSE_ASSETS) {
    try {
      const url = buildUrl(['query1', 'finance', 'yahoo', 'com'], `/v8/finance/chart/${nyse.yahoo}?interval=5m&range=1d`)
      const r = await http1Get(url)
      if (r.status >= 200 && r.status < 300) {
        const json = JSON.parse(r.text) as {
          chart?: {
            result?: Array<{
              meta?: { regularMarketOpen?: number; regularMarketPrice?: number; chartPreviousClose?: number }
            }>
          }
        }
        const meta = json.chart?.result?.at(0)?.meta
        const openPrice = meta?.regularMarketOpen ?? meta?.regularMarketPrice
        const prevClose = meta?.chartPreviousClose
        if (typeof openPrice === 'number' && openPrice > 0) {
          const chg = typeof prevClose === 'number' && prevClose > 0 ? ((openPrice - prevClose) / prevClose) * 100 : null
          prices[nyse.id] = { price: openPrice, change24h: chg, nyseOpen: openPrice }
        }
      }
    } catch { /* next */ }
  }

  // Vela de abertura da sessão de NY (14:30 UTC) para Ouro (PAXG/GC=F)
  try {
    const r = await http1Get(buildUrl(['api', 'kraken', 'com'], '/0/public/OHLC?pair=PAXGUSD&interval=60'))
    if (r.status >= 200 && r.status < 300) {
      const json = JSON.parse(r.text) as { result?: Record<string, Array<[number, string, string, string, string]>> }
      const candles = json.result ? Object.values(json.result).find((v) => Array.isArray(v)) : undefined
      if (candles && prices['pax-gold']) {
        const nyOpenCandle = [...candles].reverse().find((c) => new Date(c[0] * 1000).getUTCHours() === 14)
        const nyOpen = nyOpenCandle ? Number(nyOpenCandle[1]) : NaN
        if (Number.isFinite(nyOpen) && nyOpen > 0) {
          prices['pax-gold'].nyseOpen = nyOpen
        }
      }
    }
  } catch { /* next */ }

  // 4. Base TVL & Stablecoins
  let baseTvl: number | null = null
  let baseStablecoins: number | null = null

  try {
    const r = await http1Get(buildUrl(['api', 'llama', 'fi'], '/v2/chains'))
    if (r.status >= 200 && r.status < 300) {
      const chains = JSON.parse(r.text) as Array<{ name?: string; tvl?: number }>
      const base = chains.find((c) => c.name?.toLowerCase() === 'base')
      if (typeof base?.tvl === 'number') baseTvl = base.tvl
    }
  } catch { /* ignore */ }

  try {
    const r = await http1Get(buildUrl(['stablecoins', 'llama', 'fi'], '/stablecoinchains'))
    if (r.status >= 200 && r.status < 300) {
      const stables = JSON.parse(r.text) as Array<{
        name?: string
        totalCirculatingUSD?: { peggedUSD?: number }
      }>
      const base = stables.find((c) => c.name?.toLowerCase() === 'base')
      const val = base?.totalCirculatingUSD?.peggedUSD
      if (typeof val === 'number') baseStablecoins = val
    }
  } catch { /* ignore */ }

  return res.status(200).json({
    assets: [
      ...ASSETS.map((a) => ({
        symbol: a.symbol,
        price: prices[a.id]?.price ?? null,
        nyseOpen: prices[a.id]?.nyseOpen ?? null,
        change24h: prices[a.id]?.change24h ?? null,
      })),
      ...NYSE_ASSETS.map((a) => ({
        symbol: a.symbol,
        price: prices[a.id]?.price ?? null,
        nyseOpen: prices[a.id]?.nyseOpen ?? null,
        change24h: prices[a.id]?.change24h ?? null,
      })),
    ],
    baseTvl,
    baseStablecoins,
  })
}
