export interface SettlementProof {
  symbol: string
  settledPrice: number
  targetPrice: number
  source: string
  settledAt: string
  yesWins: boolean
  txHash?: string
}

export const SETTLEMENT_PROOFS: Record<number, SettlementProof> = {
  3: {
    symbol: 'BTC',
    settledPrice: 58833.0,
    targetPrice: 60000,
    source: 'DeFiLlama / CoinGecko',
    settledAt: 'Nov 30, 2026 00:00 UTC',
    yesWins: false,
  },
  4: {
    symbol: 'ETH',
    settledPrice: 1654.82,
    targetPrice: 1680,
    source: 'DeFiLlama / CoinGecko',
    settledAt: 'Nov 30, 2026 00:00 UTC',
    yesWins: false,
  },
  5: {
    symbol: 'SOL',
    settledPrice: 71.34,
    targetPrice: 72,
    source: 'DeFiLlama / CoinGecko',
    settledAt: 'Nov 30, 2026 00:00 UTC',
    yesWins: false,
  },
  6: {
    symbol: 'HYPE',
    settledPrice: 63.36,
    targetPrice: 65,
    source: 'DeFiLlama / CoinGecko',
    settledAt: 'Nov 30, 2026 00:00 UTC',
    yesWins: false,
  },
}
