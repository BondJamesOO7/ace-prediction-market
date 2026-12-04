import type { VercelRequest, VercelResponse } from '@vercel/node'
import { createClient } from 'redis'
import { verifyMessage } from 'viem'

const ADMIN_ADDRESS = '0xfb2eb53061b56cc8a335ad97a0c8a2a819dd6ade'
const DEFAULT_HIDDEN = [1, 2, 21, 24, 25, 26, 27]
const REDIS_KEY = 'ace:hidden_markets'

async function withRedis<T>(fn: (client: ReturnType<typeof createClient>) => Promise<T>): Promise<T | null> {
  const url = process.env.STORAGE_URL || process.env.REDIS_URL
  if (!url) return null
  const client = createClient({ url })
  try {
    await client.connect()
    return await fn(client)
  } catch {
    return null
  } finally {
    await client.quit().catch(() => {})
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    const raw = await withRedis((c) => c.get(REDIS_KEY))
    let extra: number[] = []
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) extra = parsed.map(Number).filter(Number.isFinite)
      } catch {}
    }
    const hiddenIds = Array.from(new Set([...DEFAULT_HIDDEN, ...extra]))
    res.setHeader('Cache-Control', 's-maxage=3, stale-while-revalidate=10')
    return res.status(200).json({ hiddenIds })
  }

  if (req.method === 'POST') {
    const { marketId, signature } = (req.body ?? {}) as {
      marketId?: number
      signature?: `0x${string}`
    }

    if (typeof marketId !== 'number' || !signature) {
      return res.status(400).json({ error: 'Missing marketId or signature' })
    }

    const message = `Hide market #${marketId} on Ace Prediction Market`
    const isValid = await verifyMessage({
      address: ADMIN_ADDRESS,
      message,
      signature,
    }).catch(() => false)

    if (!isValid) {
      return res.status(401).json({ error: 'Unauthorized: only admin wallet can hide markets' })
    }

    const updated = await withRedis(async (c) => {
      const raw = await c.get(REDIS_KEY)
      let current: number[] = []
      if (raw) {
        try {
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed)) current = parsed.map(Number).filter(Number.isFinite)
        } catch {}
      }
      const next = Array.from(new Set([...DEFAULT_HIDDEN, ...current, marketId]))
      await c.set(REDIS_KEY, JSON.stringify(next))
      return next
    })

    if (!updated) {
      return res.status(500).json({ error: 'Redis connection failed on Vercel' })
    }

    return res.status(200).json({ hiddenIds: updated })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
