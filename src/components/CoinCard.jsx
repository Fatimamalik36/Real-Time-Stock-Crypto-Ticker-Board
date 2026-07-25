import { motion } from 'framer-motion'
import { Star, TrendingUp, TrendingDown, BellPlus } from 'lucide-react'
import SparklineChart from './SparklineChart'
import { classNames, formatPrice, formatPercent, formatCompact } from '../utils/helpers'

function CoinAvatar({ icon, color, size = 40 }) {
  return (
    <div
      className="flex items-center justify-center rounded-full font-display font-bold text-white shrink-0"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: `linear-gradient(135deg, ${color[0]}, ${color[1]})`,
      }}
    >
      {icon}
    </div>
  )
}

export default function CoinCard({
  coin,
  isFavorite,
  onToggleFavorite,
  onOpenAlert,
  flash,
  variant = 'grid',
}) {
  const positive = coin.changePercent >= 0

  if (variant === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={classNames(
          'grid grid-cols-12 items-center gap-3 px-4 py-3.5 border-b border-white/[0.05] transition-colors hover:bg-white/[0.03]',
          flash === 'up' && 'animate-flash-green',
          flash === 'down' && 'animate-flash-red'
        )}
      >
        <div className="col-span-6 sm:col-span-4 flex items-center gap-3 min-w-0">
          <button
            onClick={() => onToggleFavorite(coin.symbol)}
            className="shrink-0 text-white/25 hover:text-neon-purple transition-colors"
            aria-label={isFavorite ? 'Remove from watchlist' : 'Add to watchlist'}
          >
            <Star size={15} fill={isFavorite ? '#a855f7' : 'none'} className={isFavorite ? 'text-neon-purple' : ''} />
          </button>
          <CoinAvatar icon={coin.icon} color={coin.color} size={32} />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{coin.base}</p>
            <p className="text-xs text-white/40 truncate hidden sm:block">{coin.name}</p>
          </div>
        </div>

        <p className="col-span-3 sm:col-span-2 text-right font-mono text-sm text-white/90">
          {formatPrice(coin.price)}
        </p>

        <p
          className={classNames(
            'col-span-3 sm:col-span-2 text-right font-mono text-sm font-medium flex items-center justify-end gap-1',
            positive ? 'text-up' : 'text-down'
          )}
        >
          {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {formatPercent(coin.changePercent)}
        </p>

        <div className="hidden md:block col-span-2 h-9">
          <SparklineChart data={coin.sparkline} isPositive={positive} height={36} />
        </div>

        <div className="hidden sm:flex col-span-1 justify-end">
          <p className="text-xs text-white/40 font-mono">${formatCompact(coin.volume)}</p>
        </div>

        <div className="hidden lg:flex col-span-0 sm:col-span-0 md:col-span-0 justify-end">
          <button
            onClick={() => onOpenAlert(coin)}
            className="text-white/25 hover:text-neon-cyan transition-colors"
            aria-label="Set price alert"
          >
            <BellPlus size={15} />
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={classNames(
        'group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 backdrop-blur-sm transition-all duration-300 hover:border-white/15 hover:shadow-glow',
        flash === 'up' && 'animate-flash-green',
        flash === 'down' && 'animate-flash-red'
      )}
    >
      <div
        className={classNames(
          'pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500',
          positive ? 'bg-up/20' : 'bg-down/20'
        )}
      />

      <div className="relative flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <CoinAvatar icon={coin.icon} color={coin.color} />
          <div>
            <p className="text-sm font-semibold text-white leading-tight">{coin.base}</p>
            <p className="text-xs text-white/40 leading-tight">{coin.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onOpenAlert(coin)}
            className="rounded-md p-1.5 text-white/30 hover:text-neon-cyan hover:bg-white/5 transition-colors"
            aria-label="Set price alert"
          >
            <BellPlus size={15} />
          </button>
          <button
            onClick={() => onToggleFavorite(coin.symbol)}
            className="rounded-md p-1.5 text-white/30 hover:text-neon-purple hover:bg-white/5 transition-colors"
            aria-label={isFavorite ? 'Remove from watchlist' : 'Add to watchlist'}
          >
            <Star size={15} fill={isFavorite ? '#a855f7' : 'none'} className={isFavorite ? 'text-neon-purple' : ''} />
          </button>
        </div>
      </div>

      <div className="relative mb-3 -mx-1">
        <SparklineChart data={coin.sparkline} isPositive={positive} height={52} />
      </div>

      <div className="relative flex items-end justify-between">
        <span className="font-mono text-lg font-bold text-white tabular-nums">
          {formatPrice(coin.price)}
        </span>
        <span
          className={classNames(
            'flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold font-mono',
            positive ? 'text-up bg-up-soft' : 'text-down bg-down-soft'
          )}
        >
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {formatPercent(coin.changePercent)}
        </span>
      </div>

      <div className="relative mt-3 flex items-center justify-between text-[11px] text-white/35 font-mono">
        <span>Vol ${formatCompact(coin.volume)}</span>
        <span>
          H ${formatCompact(coin.high24h)} · L ${formatCompact(coin.low24h)}
        </span>
      </div>
    </motion.div>
  )
}
