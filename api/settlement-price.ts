import type { VercelRequest, VercelResponse } from '@vercel/node'

const COINS: Record<string, string> = {
  BTC: 'coingecko:bitcoin',
  ETH: 'coingecko:ethereum',
  SOL: 'coingecko:solana',
  HYPE: 'coingecko:hyperliquid',
  PAXG: 'coingecko:pax-gold',
  XAUT: 'coingecko:tether-gold',
  ONDO: 'coingecko:ondo-finance',
  LINK: 'coingecko:chainlink',
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const symbol = String(req.query.symbol ?? '').toUpperCase().trim()
  const timestamp = Number(req.query.timestamp ?? 0)
  const llamaId = COINS[symbol]

  if (!llamaId) {
    return res.status(400).json({ error: 'Unsupported symbol' })
  }

  try {
    let price: number | undefined

    if (Number.isFinite(timestamp) && timestamp > 0) {
      const histRes = await fetch(`https://llama.fi{timestamp}/${llamaId}`)
      if (histRes.ok) {
        const histJson = (await histRes.json()) as { coins?: Record<string, { price?: number }> }
        price = histJson.coins?.[llamaId]?.price
      }
    }

    if (typeof price !== 'number' || price <= 0) {
      const currRes = await fetch(`https://llama.fi{llamaId}`)
      if (currRes.ok) {
        const currJson = (await currRes.json()) as { coins?: Record<string, { price?: number }> }
        price = currJson.coins?.[llamaId]?.price
      }
    }

    if (typeof price === 'number' && price > 0) {
      res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')
      return res.status(200).json({ price, source: 'DeFiLlama' })
    }

    return res.status(404).json({ error: 'Price not found' })
  } catch {
    return res.status(500).json({ error: 'Failed to fetch price' })
  }
}
