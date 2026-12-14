export interface MarketTheme {
  ticker: string
  border: string
  glow: string
  spotRgb: string
}

const ASSET_PALETTE: Record<string, MarketTheme> = {
  // Pares
  'ETH/BTC': {
    ticker: 'ETH/BTC',
    border: '#627EEA',
    glow: 'rgba(98, 126, 234, 0.14)',
    spotRgb: '98, 126, 234',
  },

  // Criptos & Commodities
  BTC:  { ticker: 'BTC',  border: '#F7931A', glow: 'rgba(247, 147, 26, 0.14)', spotRgb: '247, 147, 26' },
  ETH:  { ticker: 'ETH',  border: '#627EEA', glow: 'rgba(98, 126, 234, 0.14)', spotRgb: '98, 126, 234' },
  SOL:  { ticker: 'SOL',  border: '#14F195', glow: 'rgba(20, 241, 149, 0.14)', spotRgb: '20, 241, 149' },
  HYPE: { ticker: 'HYPE', border: '#50E3C2', glow: 'rgba(80, 227, 194, 0.14)', spotRgb: '80, 227, 194' },
  LINK: { ticker: 'LINK', border: '#375BD2', glow: 'rgba(55, 91, 210, 0.16)',  spotRgb: '55, 91, 210' },
  PAXG: { ticker: 'PAXG', border: '#E5B80B', glow: 'rgba(229, 184, 11, 0.14)', spotRgb: '229, 184, 11' },
  ONDO: { ticker: 'ONDO', border: '#FFFFFF', glow: 'rgba(255, 255, 255, 0.12)', spotRgb: '255, 255, 255' },
  AERO: { ticker: 'AERO', border: '#0052FF', glow: 'rgba(0, 82, 255, 0.16)',   spotRgb: '0, 82, 255' },

  // Ações
  NVDA:  { ticker: 'NVDA',  border: '#76B900', glow: 'rgba(118, 185, 0, 0.14)',   spotRgb: '118, 185, 0' },
  MSTR:  { ticker: 'MSTR',  border: '#D9232E', glow: 'rgba(217, 35, 46, 0.14)',   spotRgb: '217, 35, 46' },
  COIN:  { ticker: 'COIN',  border: '#0052FF', glow: 'rgba(0, 82, 255, 0.16)',    spotRgb: '0, 82, 255' },
  META:  { ticker: 'META',  border: '#0668E1', glow: 'rgba(6, 104, 225, 0.14)',   spotRgb: '6, 104, 225' },
  AMZN:  { ticker: 'AMZN',  border: '#FF9900', glow: 'rgba(255, 153, 0, 0.14)',   spotRgb: '255, 153, 0' },
  MSFT:  { ticker: 'MSFT',  border: '#00A4EF', glow: 'rgba(0, 164, 239, 0.14)',   spotRgb: '0, 164, 239' },
  TSLA:  { ticker: 'TSLA',  border: '#E82127', glow: 'rgba(232, 33, 39, 0.14)',   spotRgb: '232, 33, 39' },
  GOOGL: { ticker: 'GOOGL', border: '#4285F4', glow: 'rgba(66, 133, 244, 0.14)',  spotRgb: '66, 133, 244' },
  AAPL:  { ticker: 'AAPL',  border: '#A2AAAD', glow: 'rgba(162, 170, 173, 0.14)', spotRgb: '162, 170, 173' },
}

const ALIAS_MAP: Record<string, string> = {
  BITCOIN: 'BTC',
  ETHEREUM: 'ETH',
  SOLANA: 'SOL',
  HYPERLIQUID: 'HYPE',
  CHAINLINK: 'LINK',
  GOLD: 'PAXG',
  XAUT: 'PAXG',
  NVIDIA: 'NVDA',
}

const DEFAULT_THEME: MarketTheme = {
  ticker: 'BASE',
  border: '#0052FF',
  glow: 'rgba(0, 82, 255, 0.15)',
  spotRgb: '59, 130, 246',
}

export function getMarketTheme(question: string): MarketTheme {
  const upperQuestion = question.toUpperCase()

  if (/\bETH\/BTC\b/.test(upperQuestion)) {
    return ASSET_PALETTE['ETH/BTC']
  }

  for (const key of Object.keys(ASSET_PALETTE)) {
    if (new RegExp(`\\b${key}\\b`).test(upperQuestion)) {
      return ASSET_PALETTE[key]
    }
  }

  for (const [alias, ticker] of Object.entries(ALIAS_MAP)) {
    if (new RegExp(`\\b${alias}\\b`).test(upperQuestion)) {
      return ASSET_PALETTE[ticker]
    }
  }

  return DEFAULT_THEME
}
