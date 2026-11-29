import type { VercelRequest, VercelResponse } from '@vercel/node'
import { createPublicClient, createWalletClient, http, parseAbi, type Address } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { base, baseSepolia } from 'viem/chains'

const MARKET_ABI = parseAbi([
  'function marketCount() view returns (uint256)',
  'function getMarket(uint256 id) view returns ((string question, address creator, uint64 closeTime, uint256 totalYes, uint256 totalNo, bool resolved, bool yesWins))',
  'function isRefundable(uint256 id) view returns (bool)',
  'function resolveMarket(uint256 id, bool yesWins)',
])

const ASSET_MAP: Record<string, { llama: string; coingecko: string; cmc: string }> = {
  BTC: { llama: 'coingecko:bitcoin', coingecko: 'bitcoin', cmc: 'BTC' },
  BITCOIN: { llama: 'coingecko:bitcoin', coingecko: 'bitcoin', cmc: 'BTC' },
  ETH: { llama: 'coingecko:ethereum', coingecko: 'ethereum', cmc: 'ETH' },
  ETHEREUM: { llama: 'coingecko:ethereum', coingecko: 'ethereum', cmc: 'ETH' },
  SOL: { llama: 'coingecko:solana', coingecko: 'solana', cmc: 'SOL' },
  SOLANA: { llama: 'coingecko:solana', coingecko: 'solana', cmc: 'SOL' },
  HYPE: { llama: 'coingecko:hyperliquid', coingecko: 'hyperliquid', cmc: 'HYPE' },
  HYPERLIQUID: { llama: 'coingecko:hyperliquid', coingecko: 'hyperliquid', cmc: 'HYPE' },
  BASE: { llama: 'coingecko:ethereum', coingecko: 'ethereum', cmc: 'ETH' },
  // Real-World Assets (RWA) & Tokenized Gold
  PAXG: { llama: 'coingecko:pax-gold', coingecko: 'pax-gold', cmc: 'PAXG' },
  GOLD: { llama: 'coingecko:pax-gold', coingecko: 'pax-gold', cmc: 'PAXG' },
  XAUT: { llama: 'coingecko:tether-gold', coingecko: 'tether-gold', cmc: 'XAUT' },
  ONDO: { llama: 'coingecko:ondo-finance', coingecko: 'ondo-finance', cmc: 'ONDO' },
  LINK: { llama: 'coingecko:chainlink', coingecko: 'chainlink', cmc: 'LINK' },
  CHAINLINK: { llama: 'coingecko:chainlink', coingecko: 'chainlink', cmc: 'LINK' },
}

function parseQuestion(question: string): { symbol: string; target: number; isAbove: boolean } | null {
  const upper = question.toUpperCase()
  const symbol = Object.keys(ASSET_MAP).find((key) => new RegExp(`\\b${key}\\b`).test(upper))
  if (!symbol) return null

  const priceMatch = question.match(/\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/)
  if (!priceMatch) return null
  const target = Number(priceMatch[1].replace(/,/g, ''))
  if (!Number.isFinite(target) || target <= 0) return null

  const isBelow = /\b(BELOW|UNDER|LESS THAN|<)\b/.test(upper)
  return { symbol, target, isAbove: !isBelow }
}

async function fetchAssetPrice(symbol: string): Promise<{ price: number; source: string } | null> {
  const asset = ASSET_MAP[symbol]
  if (!asset) return null

  // 1. DeFiLlama (free, no key required)
  try {
    const res = await fetch(`https://llama.fi{asset.llama}`)
    if (res.ok) {
      const json = (await res.json()) as { coins?: Record<string, { price?: number }> }
      const price = json.coins?.[asset.llama]?.price
      if (typeof price === 'number' && price > 0) return { price, source: 'DeFiLlama' }
    }
  } catch { /* fallback to CoinGecko */ }

  // 2. CoinGecko (free public endpoint)
  try {
    const res = await fetch(
      `https://coingecko.com{asset.coingecko}&vs_currencies=usd`,
    )
    if (res.ok) {
      const json = (await res.json()) as Record<string, { usd?: number }>
      const price = json[asset.coingecko]?.usd
      if (typeof price === 'number' && price > 0) return { price, source: 'CoinGecko' }
    }
  } catch { /* fallback to CoinMarketCap */ }

  // 3. CoinMarketCap (when CMC_API_KEY is configured in Vercel)
  const cmcKey = process.env.CMC_API_KEY
  if (cmcKey) {
    try {
      const res = await fetch(
        `https://coinmarketcap.com{asset.cmc}&convert=USD`,
        { headers: { 'X-CMC_PRO_API_KEY': cmcKey } },
      )
      if (res.ok) {
        const json = (await res.json()) as {
          data?: Record<string, { quote?: { USD?: { price?: number } } }>
        }
        const price = json.data?.[asset.cmc]?.quote?.USD?.price
        if (typeof price === 'number' && price > 0) return { price, source: 'CoinMarketCap' }
      }
    } catch { /* all sources failed */ }
  }

  return null
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const cronSecret = process.env.CRON_SECRET
  if (cronSecret && req.headers.authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const pk = process.env.RESOLVER_PRIVATE_KEY as `0x${string}` | undefined
  if (!pk) {
    return res.status(500).json({ error: 'Missing RESOLVER_PRIVATE_KEY env var' })
  }

  const chainId = Number(process.env.VITE_CHAIN_ID) === 8453 ? 8453 : 84532
  const chain = chainId === 8453 ? base : baseSepolia
  const rpcUrl = chainId === 8453 ? 'https://mainnet.base.org' : 'https://sepolia.base.org'
  const marketAddress = (process.env.VITE_MARKET_ADDRESS ??
    (chainId === 8453
      ? '0x3009f6e4db56bbf0bd7e86cbafaa81505e96182d'
      : '0xdc54b1845ed9c02396dcdf0615ec7da6f7bcc215')) as Address

  const publicClient = createPublicClient({ chain, transport: http(rpcUrl) })
  const account = privateKeyToAccount(pk)
  const walletClient = createWalletClient({ account, chain, transport: http(rpcUrl) })

  const total = Number(
    await publicClient.readContract({
      address: marketAddress,
      abi: MARKET_ABI,
      functionName: 'marketCount',
    }),
  )

  const now = Math.floor(Date.now() / 1000)
  const results: unknown[] = []

  for (let id = 1; id <= total; id++) {
    const m = await publicClient.readContract({
      address: marketAddress,
      abi: MARKET_ABI,
      functionName: 'getMarket',
      args: [BigInt(id)],
    })

    if (m.resolved || now < Number(m.closeTime)) continue

    const refundable = await publicClient.readContract({
      address: marketAddress,
      abi: MARKET_ABI,
      functionName: 'isRefundable',
      args: [BigInt(id)],
    })
    if (refundable) continue

    const parsed = parseQuestion(m.question)
    if (!parsed) {
      results.push({ id, status: 'skipped_unparseable_question', question: m.question })
      continue
    }

    const quote = await fetchAssetPrice(parsed.symbol)
    if (!quote) {
      results.push({ id, status: 'skipped_price_unavailable', symbol: parsed.symbol })
      continue
    }

    const yesWins = parsed.isAbove ? quote.price > parsed.target : quote.price < parsed.target
    const hash = await walletClient.writeContract({
      address: marketAddress,
      abi: MARKET_ABI,
      functionName: 'resolveMarket',
      args: [BigInt(id), yesWins],
    })

    results.push({
      id,
      question: m.question,
      symbol: parsed.symbol,
      target: parsed.target,
      fetchedPrice: quote.price,
      source: quote.source,
      yesWins,
      txHash: hash,
    })
  }

  return res.status(200).json({ chainId, checked: total, resolved: results })
}
