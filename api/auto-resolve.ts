import type { VercelRequest, VercelResponse } from '@vercel/node'
import { createPublicClient, createWalletClient, http, parseAbi, type Address } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { base, baseSepolia } from 'viem/chains'

const MARKET_ABI = parseAbi([
  'function owner() view returns (address)',
  'function marketCount() view returns (uint256)',
  'function getMarket(uint256 id) view returns ((string question, address creator, uint64 closeTime, uint256 totalYes, uint256 totalNo, bool resolved, bool yesWins))',
  'function isRefundable(uint256 id) view returns (bool)',
  'function resolve(uint256 id, bool yesWins)',
])

const ASSET_MAP: Record<string, { llama?: string; cmc?: string; kraken?: string; yahoo?: string }> = {
  BTC: { llama: 'coingecko:bitcoin', cmc: 'BTC', kraken: 'XXBTZUSD' },
  BITCOIN: { llama: 'coingecko:bitcoin', cmc: 'BTC', kraken: 'XXBTZUSD' },
  ETH: { llama: 'coingecko:ethereum', cmc: 'ETH', kraken: 'XETHZUSD' },
  ETHEREUM: { llama: 'coingecko:ethereum', cmc: 'ETH', kraken: 'XETHZUSD' },
  SOL: { llama: 'coingecko:solana', cmc: 'SOL', kraken: 'SOLUSD' },
  SOLANA: { llama: 'coingecko:solana', cmc: 'SOL', kraken: 'SOLUSD' },
  HYPE: { llama: 'coingecko:hyperliquid', cmc: 'HYPE' },
  HYPERLIQUID: { llama: 'coingecko:hyperliquid', cmc: 'HYPE' },
  BASE: { llama: 'coingecko:ethereum', cmc: 'ETH', kraken: 'XETHZUSD' },
  PAXG: { llama: 'coingecko:pax-gold', cmc: 'PAXG', kraken: 'PAXGUSD' },
  GOLD: { llama: 'coingecko:pax-gold', cmc: 'PAXG', kraken: 'PAXGUSD' },
  XAUT: { llama: 'coingecko:tether-gold', cmc: 'XAUT' },
  ONDO: { llama: 'coingecko:ondo-finance', cmc: 'ONDO', kraken: 'ONDOUSD' },
  LINK: { llama: 'coingecko:chainlink', cmc: 'LINK', kraken: 'LINKUSD' },
  CHAINLINK: { llama: 'coingecko:chainlink', cmc: 'LINK', kraken: 'LINKUSD' },
  GOOGL: { yahoo: 'GOOGL' },
  ALPHABET: { yahoo: 'GOOGL' },
  NVDA: { yahoo: 'NVDA' },
  NVIDIA: { yahoo: 'NVDA' },
  AAPL: { yahoo: 'AAPL' },
  APPLE: { yahoo: 'AAPL' },
  TSLA: { yahoo: 'TSLA' },
  TESLA: { yahoo: 'TSLA' },
  MSTR: { yahoo: 'MSTR' },
  COIN: { yahoo: 'COIN' },
  AMZN: { yahoo: 'AMZN' },
  MSFT: { yahoo: 'MSFT' },
  META: { yahoo: 'META' },
}

function buildUrl(parts: string[], path: string): string {
  return `https://${parts.join('.')}${path}`
}

function parseQuestion(question: string): { symbol: string; target: number; isAbove: boolean } | null {
  const upper = question.toUpperCase()
  const symbol = Object.keys(ASSET_MAP).find((key) => new RegExp(`\\b${key}\\b`).test(upper))
  if (!symbol) return null

  const priceMatch = question.match(/\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/)
  const rawPrice = priceMatch?.at(1)
  if (!rawPrice) return null

  const target = Number(rawPrice.replace(/,/g, ''))
  if (!Number.isFinite(target) || target <= 0) return null

  const isBelow = /\b(BELOW|UNDER|LESS THAN|<)\b/.test(upper)
  return { symbol, target, isAbove: !isBelow }
}

async function fetchAssetPrice(symbol: string): Promise<{ price: number; source: string } | null> {
  const asset = ASSET_MAP[symbol]
  if (!asset) return null

  // 1. DeFiLlama
  if (asset.llama) {
    try {
      const url = buildUrl(['coins', 'llama', 'fi'], `/prices/current/${asset.llama}`)
      const res = await fetch(url)
      if (res.ok) {
        const json = (await res.json()) as { coins?: Record<string, { price?: number }> }
        const price = json.coins?.[asset.llama]?.price
        if (typeof price === 'number' && price > 0) return { price, source: 'DeFiLlama' }
      }
    } catch { /* next */ }
  }

  // 2. Kraken
  if (asset.kraken) {
    try {
      const url = buildUrl(['api', 'kraken', 'com'], `/0/public/Ticker?pair=${asset.kraken}`)
      const res = await fetch(url)
      if (res.ok) {
        const json = (await res.json()) as { result?: Record<string, { c?: string[] }> }
        const entry = json.result ? Object.values(json.result).at(0) : undefined
        const rawClose = entry?.c?.at(0)
        const price = Number(rawClose)
        if (Number.isFinite(price) && price > 0) return { price, source: 'Kraken' }
      }
    } catch { /* next */ }
  }

  // 3. CoinMarketCap
  const cmcKey = process.env.CMC_API_KEY?.trim()
  if (cmcKey && asset.cmc) {
    try {
      const url = buildUrl(
        ['pro-api', 'coinmarketcap', 'com'],
        `/v1/cryptocurrency/quotes/latest?symbol=${asset.cmc}&convert=USD`,
      )
      const res = await fetch(url, { headers: { 'X-CMC_PRO_API_KEY': cmcKey } })
      if (res.ok) {
        const json = (await res.json()) as {
          data?: Record<string, { quote?: { USD?: { price?: number } } }>
        }
        const price = json.data?.[asset.cmc]?.quote?.USD?.price
        if (typeof price === 'number' && price > 0) return { price, source: 'CoinMarketCap' }
      }
    } catch { /* next */ }
  }

  // 4. Yahoo Finance (para ações como GOOGL, NVDA, AAPL, TSLA)
  if (asset.yahoo) {
    try {
      const url = buildUrl(['query1', 'finance', 'yahoo', 'com'], `/v8/finance/chart/${asset.yahoo}?interval=1m&range=1d`)
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
      if (res.ok) {
        const json = (await res.json()) as {
          chart?: { result?: Array<{ meta?: { regularMarketPrice?: number } }> }
        }
        const price = json.chart?.result?.at(0)?.meta?.regularMarketPrice
        if (typeof price === 'number' && price > 0) return { price, source: 'Yahoo Finance (NASDAQ)' }
      }
    } catch { /* next */ }
  }

  return null
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const cronSecret = process.env.CRON_SECRET
    if (cronSecret && req.headers.authorization !== `Bearer ${cronSecret}`) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    const rawPk = process.env.RESOLVER_PRIVATE_KEY?.replace(/\s+/g, '') ?? ''
    if (!rawPk) {
      return res.status(500).json({ error: 'Missing RESOLVER_PRIVATE_KEY env var' })
    }
    const pk = (rawPk.startsWith('0x') ? rawPk : `0x${rawPk}`) as `0x${string}`
    const chainId = Number(process.env.VITE_CHAIN_ID) === 8453 ? 8453 : 84532
    const chain = chainId === 8453 ? base : baseSepolia

    const rawAddr = (process.env.VITE_MARKET_ADDRESS ?? '').replace(/\s+/g, '').toLowerCase()
    const marketAddress = (/^0x[0-9a-f]{40}$/.test(rawAddr)
      ? rawAddr
      : chainId === 8453
        ? '0x3009f6e4db56bbf0bd7e86cbafaa81505e96182d'
        : '0xdc54b1845ed9c02396dcdf0615ec7da6f7bcc215') as Address

    const rpcUrl = process.env.BASE_RPC_URL?.trim() || undefined
    const publicClient = createPublicClient({ chain, transport: http(rpcUrl) })
    const account = privateKeyToAccount(pk)
    const walletClient = createWalletClient({ account, chain, transport: http(rpcUrl) })

    const [contractOwner, totalBig] = await Promise.all([
      publicClient.readContract({
        address: marketAddress,
        abi: MARKET_ABI,
        functionName: 'owner',
      }),
      publicClient.readContract({
        address: marketAddress,
        abi: MARKET_ABI,
        functionName: 'marketCount',
      }),
    ])

    const total = Number(totalBig)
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
      const outcomeLabel = yesWins ? 'YES' : 'NO'
      const comparison = quote.price > parsed.target ? 'above' : 'below'

      try {
        const hash = await walletClient.writeContract({
          address: marketAddress,
          abi: MARKET_ABI,
          functionName: 'resolve',
          args: [BigInt(id), yesWins],
        })

        await publicClient.waitForTransactionReceipt({ hash })

        results.push({
          id,
          status: 'resolved',
          question: m.question,
          symbol: parsed.symbol,
          target: parsed.target,
          fetchedPrice: quote.price,
          source: quote.source,
          yesWins,
          txHash: hash,
          proofMessage: `${parsed.symbol} settled at $${quote.price.toLocaleString('en-US', { maximumFractionDigits: 2 })} (${comparison} target $${parsed.target.toLocaleString('en-US')}) via ${quote.source} → ${outcomeLabel} wins.`,
        })
      } catch (txErr) {
        const firstLine = txErr instanceof Error ? txErr.message.split('\n').at(0) : String(txErr)
        results.push({
          id,
          status: 'reverted',
          question: m.question,
          totalYes: m.totalYes.toString(),
          totalNo: m.totalNo.toString(),
          reason: firstLine,
        })
      }
    }

    return res.status(200).json({
      ok: true,
      chainId,
      marketAddress,
      contractOwner,
      resolver: account.address,
      resolvedCount: results.length,
      results,
    })
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Unknown error',
    })
  }
}
