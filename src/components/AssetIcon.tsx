interface AssetIconProps {
  ticker: string
  color: string
}

export function AssetIcon({ ticker, color }: AssetIconProps) {
  const symbol = ticker.toUpperCase()

  // Caso especial: Par ETH/BTC (dois círculos sobrepostos)
  if (symbol === 'ETH/BTC') {
    return (
      <div className="flex shrink-0 items-center -space-x-2" aria-label="ETH/BTC">
        <span
          className="flex size-9 items-center justify-center rounded-full border-2 border-[#0B132B] text-white shadow-sm"
          style={{ backgroundColor: '#627EEA' }}
        >
          <svg viewBox="0 0 24 24" className="size-4 fill-current">
            <path d="M12 2L5.5 12.2 12 16l6.5-3.8L12 2zm0 15.8L5.5 14 12 22l6.5-8-6.5 3.8z" />
          </svg>
        </span>
        <span
          className="flex size-9 items-center justify-center rounded-full border-2 border-[#0B132B] text-white shadow-sm"
          style={{ backgroundColor: '#F7931A' }}
        >
          <svg viewBox="0 0 24 24" className="size-4 fill-current">
            <path d="M14.8 11.4c.8-.4 1.3-1.1 1.3-2.1 0-1.5-1.1-2.4-2.8-2.6V5h-1.4v1.6h-1.1V5H9.4v1.6H7v1.5h1.1c.4 0 .6.2.6.6v6.6c0 .4-.2.6-.6.6H7v1.5h2.4V19h1.4v-1.6h1.1V19h1.4v-1.6c2-.1 3.3-1.1 3.3-2.9 0-1.4-.7-2.5-1.8-3.1zM10.8 8.3h1.7c.9 0 1.5.4 1.5 1.2s-.6 1.2-1.5 1.2h-1.7V8.3zm2 7.4h-2v-2.7h2c1 0 1.7.5 1.7 1.3 0 .9-.7 1.4-1.7 1.4z" />
          </svg>
        </span>
      </div>
    )
  }

  const renderGlyph = () => {
    switch (symbol) {
      case 'BTC':
        return (
          <svg viewBox="0 0 24 24" className="size-5 fill-current">
            <path d="M14.8 11.4c.8-.4 1.3-1.1 1.3-2.1 0-1.5-1.1-2.4-2.8-2.6V5h-1.4v1.6h-1.1V5H9.4v1.6H7v1.5h1.1c.4 0 .6.2.6.6v6.6c0 .4-.2.6-.6.6H7v1.5h2.4V19h1.4v-1.6h1.1V19h1.4v-1.6c2-.1 3.3-1.1 3.3-2.9 0-1.4-.7-2.5-1.8-3.1zM10.8 8.3h1.7c.9 0 1.5.4 1.5 1.2s-.6 1.2-1.5 1.2h-1.7V8.3zm2 7.4h-2v-2.7h2c1 0 1.7.5 1.7 1.3 0 .9-.7 1.4-1.7 1.4z" />
          </svg>
        )
      case 'ETH':
        return (
          <svg viewBox="0 0 24 24" className="size-5 fill-current">
            <path d="M12 2L5.5 12.2 12 16l6.5-3.8L12 2zm0 15.8L5.5 14 12 22l6.5-8-6.5 3.8z" />
          </svg>
        )
      case 'SOL':
        return (
          <svg viewBox="0 0 24 24" className="size-4 fill-current">
            <path d="M6.5 6.5h12l-2 2.5h-12l2-2.5zm0 4.3h12l-2 2.4h-12l2-2.4zm0 4.2h12l-2 2.5h-12l2-2.5z" />
          </svg>
        )
      case 'HYPE':
        return (
          <svg viewBox="0 0 24 24" className="size-5 fill-current">
            <path d="M7.5 8C5.6 8 4 9.8 4 12s1.6 4 3.5 4c1.6 0 2.8-1 4.5-2.6 1.7 1.6 2.9 2.6 4.5 2.6 1.9 0 3.5-1.8 3.5-4s-1.6-4-3.5-4c-1.6 0-2.8 1-4.5 2.6C10.3 9 9.1 8 7.5 8z" />
          </svg>
        )
      case 'LINK':
        return (
          <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="2.4">
            <polygon points="12 3 19.5 7.5 19.5 16.5 12 21 4.5 16.5 4.5 7.5 12 3" />
          </svg>
        )
      case 'PAXG':
        return (
          <svg viewBox="0 0 24 24" className="size-5 fill-current">
            <path d="M7 15h10l-1.5-4h-7L7 15zm-2 3h14l-1-2H6l-1 2zm4.5-8h5L13.5 7h-3L9.5 10z" />
          </svg>
        )
      case 'ONDO':
        return (
          <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="2.3">
            <circle cx="12" cy="12" r="6.5" />
            <path d="M5.5 12h13" />
          </svg>
        )
      case 'AERO':
        return (
          <svg viewBox="0 0 24 24" className="size-5 fill-current">
            <path d="M12 4L4 18h4.5l3.5-6.5L15.5 18H20L12 4z" />
          </svg>
        )
      default:
        // Ações (NVDA, TSLA, MSTR, COIN, AAPL, etc.) e outros tickers
        return (
          <span className="text-[11px] font-black tracking-tighter">
            {symbol.slice(0, 4)}
          </span>
        )
    }
  }

  // Fundo escuro para ícones claros (como HYPE, SOL, ONDO, PAXG) terem alto contraste
  const darkGlyphTickers = ['HYPE', 'SOL', 'ONDO', 'PAXG', 'AAPL']
  const textColor = darkGlyphTickers.includes(symbol) ? '#0B132B' : '#FFFFFF'

  return (
    <div
      className="flex size-10 shrink-0 items-center justify-center rounded-full shadow-md"
      style={{
        backgroundColor: color,
        color: textColor,
      }}
      aria-label={symbol}
    >
      {renderGlyph()}
    </div>
  )
}
