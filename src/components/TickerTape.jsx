import { classNames, formatPrice, formatPercent } from '../utils/helpers'

// Infinite horizontal marquee of live prices, TradingView-style.
export default function TickerTape({ coins = [] }) {
  if (!coins.length) return null

  // Duplicate the list so the CSS animation (-50%) loops seamlessly.
  const loop = [...coins, ...coins]

  return (
    <div className="relative w-full overflow-hidden border-y border-white/[0.06] bg-base-900/60 py-2.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-base-950 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-base-950 to-transparent z-10" />
      <div className="flex w-max animate-marquee">
        {loop.map((coin, i) => {
          const positive = coin.changePercent >= 0
          return (
            <div
              key={`${coin.symbol}-${i}`}
              className="flex items-center gap-2 px-5 text-sm font-mono whitespace-nowrap"
            >
              <span className="font-semibold text-white/80">{coin.base}</span>
              <span className="text-white/50">{formatPrice(coin.price)}</span>
              <span
                className={classNames(
                  'font-medium',
                  positive ? 'text-up' : 'text-down'
                )}
              >
                {formatPercent(coin.changePercent)}
              </span>
              <span className="text-white/10 pl-3">/</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
