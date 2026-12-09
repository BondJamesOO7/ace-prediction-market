import https from 'node:https'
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

const MONTHS_MAP: Record<string, number> = {
  JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
  JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11,
}

function getTargetResultUnix(question: string, closeTimeSec: number): number {
  const m = question.match(/\bon\s+([A-Za-z]{3})\s+(\d{1,2})\s+at\s+(\d{1,2}):(\d{2})\s*UTC/i)
  if (!m) return closeTimeSec + 120
  const monthIdx = MONTHS_MAP[m[1].toUpperCase()]
  if (monthIdx === undefined) return closeTimeSec + 120
  const day = Number(m[2])
  const hour = Number(m[3])
  const minute = Number(m[4])
  const closeDate = new Date(closeTimeSec * 1000)
  let year = closeDate.getUTCFullYear()
  if (closeDate.getUTCMonth() === 11 && monthIdx === 0) year += 1
  const parsedUnix = Math.floor(Date.UTC(year, monthIdx, day, hour, minute, 0) / 1000)
  return Math.max(closeTimeSec + 120, parsedUnix + 60)
}

function buildUrl(parts: string[], path: string): string {
  return `https://${parts.join('.')}${path}`
}

const http1Agent = new https.Agent({ keepAlive: false, ALPNProtocols: ['http/1.1'] })

function http1Request(
  targetUrl: string,
  options: { method?: 'GET' | 'POST'; body?: string; headers?: Record<string, string> } = {},
): Promise<{ status: number; text: string }> {
  const method = options.method ?? 'GET'
  const bodyStr = options.body
  const headers: Record<string, string> = {
    'User-Agent': 'Mozilla/5.0 (compatible; AceBot/1.0)',
    Accept: 'application/json, text/plain, */*',
    ...(options.headers ?? {}),
  }
  if (bodyStr !== undefined) {
    headers['Content-Type'] = 'application/json'
    headers['Content-Length'] = String(Buffer.byteLength(bodyStr))
  }

  return new Promise((resolve, reject) => {
    const req = https.request(targetUrl, { method, agent: http1Agent, headers, timeout: 6_000 }, (res) => {
      if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const nextUrl = new URL(res.headers.location, targetUrl).toString()
        res.resume()
        http1Request(nextUrl, options).then(resolve, reject)
        return
      }
      const chunks: Buffer[] = []
      res.on('data', (chunk: Buffer) => chunks.push(chunk))
      res.on('end', () => {
        resolve({ status: res.statusCode ?? 200, text: Buffer.concat(chunks).toString('utf8') })
      })
    })
    req.on('timeout', () => req.destroy(new Error(`Timeout: ${targetUrl}`)))
    req.on('error', reject)
    if (bodyStr !== undefined) req.write(bodyStr)
    req.end()
  })
}

async function rpcHttp1Fetch(input: string | URL | Request, init?: RequestInit): Promise<Response> {
  const targetUrl = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
  const bodyStr = typeof init?.body === 'string' ? init.body : ''
  const { status, text } = await http1Request(targetUrl, { method: 'POST', body: bodyStr })
  return new Response(text, { status })
}

async function fetchFredSeries(seriesId: string): Promise<Array<{ date: string; value: number }>> {
  const url = buildUrl(['fred', 'stlouisfed', 'org'], `/graph/fredgraph.csv?id=${seriesId}`)
  const res = await http1Request(url)
  if (res.status < 200 || res.status >= 300) return []
  const lines = res.text.trim().split('\n').slice(1)
  const rows: Array<{ date: string; value: number }> = []
  for (const line of lines) {
    const [date, rawVal] = line.split(',')
    const num = Number(rawVal)
    if (date && Number.isFinite(num)) rows.push({ date: date.trim(), value: num })
  }
  return rows
}

async function evaluateMacroQuestion(
  question: string,
): Promise<{ yesWins: boolean; proofMessage: string } | null> {
  const upper = question.toUpperCase()

  if (/\b(FOMC|FEDERAL RESERVE|FED FUNDS|INTEREST RATES?)\b/.test(upper)) {
    const rows = await fetchFredSeries('DFEDTARU')
    if (rows.length < 2) return null
    const prev = rows[rows.length - 2]
    const latest = rows[rows.length - 1]
    const pctMatch = question.match(/([0-9]+(?:\.[0-9]+)?)\s*%/)
    if (pctMatch) {
      const target = Number(pctMatch[1])
      const isBelow = /\b(BELOW|UNDER|LESS THAN|CUT|<)\b/.test(upper)
      const yesWins = isBelow ? latest.value < target : latest.value > target
      return {
        yesWins,
        proofMessage: `Federal Reserve Upper Target Rate (FRED DFEDTARU) settled at ${latest.value.toFixed(2)}% on ${latest.date} vs ${target}% → ${yesWins ? 'YES' : 'NO'} wins.`,
      }
    }
    const isCut = /\b(CUT|LOWER|REDUCE|DECREASE)\b/.test(upper)
    const isHike = /\b(HIKE|RAISE|INCREASE)\b/.test(upper)
    const yesWins = isCut
      ? latest.value < prev.value
      : isHike
        ? latest.value > prev.value
        : latest.value !== prev.value
    return {
      yesWins,
      proofMessage: `Federal Reserve Upper Target Rate (FRED DFEDTARU): ${prev.value.toFixed(2)}% → ${latest.value.toFixed(2)}% (${latest.date}) → ${yesWins ? 'YES' : 'NO'} wins.`,
    }
  }

  if (/\b(CPI|INFLATION|CONSUMER PRICE INDEX)\b/.test(upper)) {
    const rows = await fetchFredSeries('CPIAUCSL')
    if (rows.length < 13) return null
    const latest = rows[rows.length - 1]
    const yearAgo = rows[rows.length - 13]
    const yoy = ((latest.value - yearAgo.value) / yearAgo.value) * 100
    const pctMatch = question.match(/([0-9]+(?:\.[0-9]+)?)\s*%/)
    const target = pctMatch ? Number(pctMatch[1]) : 2.7
    const isBelow = /\b(BELOW|UNDER|LESS THAN|<)\b/.test(upper)
    const yesWins = isBelow ? yoy < target : yoy > target
    return {
      yesWins,
      proofMessage: `US YoY CPI (BLS / FRED CPIAUCSL) settled at ${yoy.toFixed(2)}% (${latest.date}) vs target ${target}% → ${yesWins ? 'YES' : 'NO'} wins.`,
    }
  }

  return null
}
function parseRatioQuestion(question: string): { base: string; quote: string; target: number; isAbove: boolean } | null {
  const upper = question.toUpperCase()
  const pairMatch = upper.match(/\b([A-Z]{2,6})\/([A-Z]{2,6})\b/)
  if (!pairMatch) return null
  const [, base, quote] = pairMatch
  if (!ASSET_MAP[base] || !ASSET_MAP[quote]) return null

  const numMatch =
    question.match(/(?:THAN|ABOVE|BELOW|OF|>|<)\s*([0-9]+(?:\.[0-9]+)?)(?!\s*:)/i) ??
    question.match(/([0-9]+\.[0-9]+)\s*(?:BTC|ETH|SOL|USD)?\??$/i)
  if (!numMatch) return null
  const target = Number(numMatch[1])
  if (!Number.isFinite(target) || target <= 0) return null

  const isBelow = /\b(BELOW|UNDER|LOWER|LESS THAN|<)\b/.test(upper)
  return { base, quote, target, isAbove: !isBelow }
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

  if (asset.kraken) {
    try {
      const url = buildUrl(['api', 'kraken', 'com'], `/0/public/Ticker?pair=${asset.kraken}`)
      const res = await http1Request(url)
      if (res.status >= 200 && res.status < 300) {
        const json = JSON.parse(res.text) as { result?: Record<string, { c?: string[] }> }
        const entry = json.result ? Object.values(json.result).at(0) : undefined
        const price = Number(entry?.c?.at(0))
        if (Number.isFinite(price) && price > 0) return { price, source: 'Kraken' }
      }
    } catch { /* next */ }
  }

  if (asset.llama) {
    try {
      const url = buildUrl(['coins', 'llama', 'fi'], `/prices/current/${asset.llama}`)
      const res = await http1Request(url)
      if (res.status >= 200 && res.status < 300) {
        const json = JSON.parse(res.text) as { coins?: Record<string, { price?: number }> }
        const price = json.coins?.[asset.llama]?.price
        if (typeof price === 'number' && price > 0) return { price, source: 'DeFiLlama' }
      }
    } catch { /* next */ }
  }

  const cmcKey = process.env.CMC_API_KEY?.trim()
  if (cmcKey && asset.cmc) {
    try {
      const url = buildUrl(
        ['pro-api', 'coinmarketcap', 'com'],
        `/v1/cryptocurrency/quotes/latest?symbol=${asset.cmc}&convert=USD`,
      )
      const res = await http1Request(url, { headers: { 'X-CMC_PRO_API_KEY': cmcKey } })
      if (res.status >= 200 && res.status < 300) {
        const json = JSON.parse(res.text) as {
          data?: Record<string, { quote?: { USD?: { price?: number } } }>
        }
        const price = json.data?.[asset.cmc]?.quote?.USD?.price
        if (typeof price === 'number' && price > 0) return { price, source: 'CoinMarketCap' }
      }
    } catch { /* next */ }
  }

  if (asset.yahoo) {
    try {
      const url = buildUrl(['query1', 'finance', 'yahoo', 'com'], `/v8/finance/chart/${asset.yahoo}?interval=1m&range=1d`)
      const res = await http1Request(url)
      if (res.status >= 200 && res.status < 300) {
        const json = JSON.parse(res.text) as {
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

    const rawRpc = process.env.BASE_RPC_URL?.trim()
    const rpcUrl = rawRpc && rawRpc.startsWith('https://') ? rawRpc : undefined
    const transport = http(rpcUrl, { batch: true, timeout: 10_000, fetchFn: rpcHttp1Fetch })
    const publicClient = createPublicClient({ chain, transport })
    const account = privateKeyToAccount(pk)
    const walletClient = createWalletClient({ account, chain, transport })

    const [contractOwner, totalBig] = await Promise.all([
      publicClient.readContract({ address: marketAddress, abi: MARKET_ABI, functionName: 'owner' }),
      publicClient.readContract({ address: marketAddress, abi: MARKET_ABI, functionName: 'marketCount' }),
    ])

    const total = Number(totalBig)
    const now = Math.floor(Date.now() / 1000)
    const results: unknown[] = []

    const ids = Array.from({ length: total }, (_, idx) => idx + 1)
    const batchMarkets = await publicClient.multicall({
      contracts: ids.map((id) => ({
        address: marketAddress,
        abi: MARKET_ABI,
        functionName: 'getMarket',
        args: [BigInt(id)],
      })),
    })

    for (let i = 0; i < ids.length; i++) {
      const id = ids[i]
      const entry = batchMarkets[i]
      if (entry.status !== 'success') continue
      const m = entry.result

      const readyAtUnix = getTargetResultUnix(m.question, Number(m.closeTime))
      if (m.resolved || now < readyAtUnix) continue

      const refundable = await publicClient.readContract({
        address: marketAddress,
        abi: MARKET_ABI,
        functionName: 'isRefundable',
        args: [BigInt(id)],
      })
      if (refundable) continue

      let yesWins: boolean
      let proofMessage: string

      const macro = await evaluateMacroQuestion(m.question)
      const ratio = !macro ? parseRatioQuestion(m.question) : null

      if (macro) {
        yesWins = macro.yesWins
        proofMessage = macro.proofMessage
      } else if (ratio) {
        const [baseQuote, quoteAsset] = await Promise.all([
          fetchAssetPrice(ratio.base),
          fetchAssetPrice(ratio.quote),
        ])
        if (!baseQuote || !quoteAsset) {
          results.push({ id, status: 'skipped_ratio_price_unavailable', pair: `${ratio.base}/${ratio.quote}` })
          continue
        }
        const currentRatio = baseQuote.price / quoteAsset.price
        yesWins = ratio.isAbove ? currentRatio > ratio.target : currentRatio < ratio.target
        proofMessage = `${ratio.base}/${ratio.quote} settled at ${currentRatio.toFixed(6)} ${ratio.quote} vs target ${ratio.target} ${ratio.quote} (${baseQuote.source}) → ${yesWins ? 'YES' : 'NO'} wins.`
      } else {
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
        yesWins = parsed.isAbove ? quote.price > parsed.target : quote.price < parsed.target
        const outcomeLabel = yesWins ? 'YES' : 'NO'
        const comparison = quote.price > parsed.target ? 'above' : 'below'
        proofMessage = `${parsed.symbol} settled at $${quote.price.toLocaleString('en-US', { maximumFractionDigits: 2 })} (${comparison} target $${parsed.target.toLocaleString('en-US')}) via ${quote.source} → ${outcomeLabel} wins.`
      }

      try {
        const hash = await walletClient.writeContract({
          address: marketAddress,
          abi: MARKET_ABI,
          functionName: 'resolve',
          args: [BigInt(id), yesWins],
        })
        await publicClient.waitForTransactionReceipt({ hash })
        results.push({ id, status: 'resolved', question: m.question, yesWins, txHash: hash, proofMessage })
      } catch (txErr) {
        const firstLine = txErr instanceof Error ? txErr.message.split('\n').at(0) : String(txErr)
        results.push({ id, status: 'reverted', question: m.question, reason: firstLine })
      }
    }

    return res.status(200).json({ ok: true, chainId, marketAddress, contractOwner, resolver: account.address, resolvedCount: results.length, results })
  } catch (err) {
    const cause = err instanceof Error && 'cause' in err ? String((err as { cause?: unknown }).cause) : undefined
    return res.status(500).json({ ok: false, error: err instanceof Error ? err.message : 'Unknown error', cause })
  }
}
