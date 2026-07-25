import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle,
  RefreshCw,
  Wifi,
  WifiOff,
  Clock,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  Star,
  Trash2,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import TickerTape from '../components/TickerTape'
import SearchBar from '../components/SearchBar'
import FilterButtons from '../components/FilterButtons'
import CoinCard from '../components/CoinCard'
import AlertModal from '../components/AlertModal'
import LoadingSkeleton from '../components/LoadingSkeleton'
import { useToast } from '../components/Toast'

import { useWebSocket } from '../hooks/useWebSocket'
import { FILTERS } from '../constants/coins'
import {
  classNames,
  formatCompact,
  formatPrice,
  formatPercent,
  formatTime,
  getStoredWatchlist,
  setStoredWatchlist,
  getStoredAlerts,
  setStoredAlerts,
  generateId,
} from '../utils/helpers'

export default function Dashboard() {
  const { coins, status, error, lastUpdated, flashes } = useWebSocket()
  const { push: pushToast } = useToast()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState(FILTERS.ALL)
  const [sortBy, setSortBy] = useState('rank')
  const [view, setView] = useState('grid')
  const [watchlist, setWatchlist] = useState(() => getStoredWatchlist())
  const [alerts, setAlerts] = useState(() => getStoredAlerts())
  const [alertCoin, setAlertCoin] = useState(null)

  const marketsRef = useRef(null)
  const watchlistRef = useRef(null)
  const alertsRef = useRef(null)
  const hasShownConnectToast = useRef(false)

  // Persist watchlist / alerts.
  useEffect(() => setStoredWatchlist(watchlist), [watchlist])
  useEffect(() => setStoredAlerts(alerts), [alerts])

  // Connection status toasts.
  useEffect(() => {
    if (status === 'live' && !hasShownConnectToast.current) {
      hasShownConnectToast.current = true
      pushToast({ type: 'success', title: 'Connected', message: 'Streaming live prices from Binance.' })
    }
    if (status === 'reconnecting' && hasShownConnectToast.current) {
      pushToast({ type: 'error', title: 'Connection lost', message: 'Attempting to reconnect…' })
    }
  }, [status, pushToast])

  // Evaluate price alerts on every coin update.
  useEffect(() => {
    if (!alerts.length || !coins.length) return
    setAlerts((prevAlerts) => {
      let changed = false
      const next = prevAlerts.filter((alert) => {
        const coin = coins.find((c) => c.symbol === alert.symbol)
        if (!coin) return true
        const hit =
          (alert.direction === 'above' && coin.price >= alert.targetPrice) ||
          (alert.direction === 'below' && coin.price <= alert.targetPrice)
        if (hit) {
          changed = true
          pushToast({
            type: 'alert',
            title: `${coin.base} alert triggered`,
            message: `Price is now ${formatPrice(coin.price)} (target ${alert.direction} ${formatPrice(
              alert.targetPrice
            )})`,
            duration: 7000,
          })
          return false // remove fired alert
        }
        return true
      })
      return changed ? next : prevAlerts
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coins])

  function toggleFavorite(symbol) {
    setWatchlist((prev) => {
      const isFav = prev.includes(symbol)
      if (isFav) {
        pushToast({ type: 'info', message: `Removed ${symbol.replace('USDT', '')} from watchlist.` })
        return prev.filter((s) => s !== symbol)
      }
      pushToast({ type: 'success', message: `Added ${symbol.replace('USDT', '')} to watchlist.` })
      return [...prev, symbol]
    })
  }

  function handleCreateAlert({ coin, direction, targetPrice }) {
    setAlerts((prev) => [
      ...prev,
      { id: generateId(), symbol: coin.symbol, base: coin.base, direction, targetPrice, createdAt: Date.now() },
    ])
    pushToast({
      type: 'success',
      title: 'Alert created',
      message: `We'll notify you when ${coin.base} goes ${direction} ${formatPrice(targetPrice)}.`,
    })
    setAlertCoin(null)
  }

  function removeAlert(id) {
    setAlerts((prev) => prev.filter((a) => a.id !== id))
  }

  function scrollTo(ref) {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Market-wide stats for the overview strip.
  const marketStats = useMemo(() => {
    if (!coins.length) return null
    const totalVolume = coins.reduce((sum, c) => sum + (c.volume || 0), 0)
    const gainers = coins.filter((c) => c.changePercent > 0).length
    const losers = coins.filter((c) => c.changePercent < 0).length
    const topGainer = [...coins].sort((a, b) => b.changePercent - a.changePercent)[0]
    return { totalVolume, gainers, losers, topGainer }
  }, [coins])

  const filteredCoins = useMemo(() => {
    let list = [...coins]

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter((c) => c.base.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
    }

    if (filter === FILTERS.GAINERS) list = list.filter((c) => c.changePercent > 0)
    if (filter === FILTERS.LOSERS) list = list.filter((c) => c.changePercent < 0)
    if (filter === FILTERS.FAVORITES) list = list.filter((c) => watchlist.includes(c.symbol))

    switch (sortBy) {
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'change-desc':
        list.sort((a, b) => b.changePercent - a.changePercent)
        break
      case 'change-asc':
        list.sort((a, b) => a.changePercent - b.changePercent)
        break
      case 'volume-desc':
        list.sort((a, b) => b.volume - a.volume)
        break
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        break // 'rank' keeps the curated TRACKED_COINS order
    }

    return list
  }, [coins, search, filter, sortBy, watchlist])

  const isLoading = status === 'connecting' && coins.length === 0
  const isError = status === 'error' && coins.length === 0

  return (
    <div className="min-h-screen bg-base-950 text-white font-body selection:bg-neon-violet/30">
      <Navbar
        watchlistCount={watchlist.length}
        alertsCount={alerts.length}
        onJumpToWatchlist={() => scrollTo(watchlistRef)}
        onJumpToAlerts={() => scrollTo(alertsRef)}
      />

      <TickerTape coins={coins} />

      <Hero featured={[...coins].sort((a, b) => b.volume - a.volume)} onExplore={() => scrollTo(marketsRef)} />

      {/* Market overview stat strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-2 mb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={DollarSign}
            label="24h Volume"
            value={marketStats ? `$${formatCompact(marketStats.totalVolume)}` : '—'}
            accent="cyan"
          />
          <StatCard
            icon={TrendingUp}
            label="Gainers"
            value={marketStats ? marketStats.gainers : '—'}
            accent="up"
          />
          <StatCard
            icon={TrendingDown}
            label="Losers"
            value={marketStats ? marketStats.losers : '—'}
            accent="down"
          />
          <StatCard
            icon={BarChart3}
            label="Top Mover"
            value={marketStats?.topGainer ? marketStats.topGainer.base : '—'}
            sub={marketStats?.topGainer ? formatPercent(marketStats.topGainer.changePercent) : null}
            accent="purple"
          />
        </div>
      </section>

      {/* Markets section */}
      <section id="markets" ref={marketsRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 scroll-mt-20">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Live Market Overview</h2>
            <div className="flex items-center gap-3 mt-1.5">
              <ConnectionBadge status={status} />
              <span className="flex items-center gap-1 text-xs text-white/35">
                <Clock size={12} />
                Last updated {formatTime(lastUpdated)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="mb-6">
          <FilterButtons
            activeFilter={filter}
            onFilterChange={setFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            view={view}
            onViewChange={setView}
          />
        </div>

        {isError && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-down/20 bg-down-soft py-16 text-center">
            <AlertTriangle size={32} className="text-down" />
            <p className="text-white font-semibold">Couldn't load market data</p>
            <p className="text-sm text-white/50 max-w-sm">{error || 'Something went wrong connecting to Binance. Please check your connection and try again.'}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-white/10 hover:bg-white/15 px-4 py-2 text-sm font-medium text-white transition-colors"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        )}

        {isLoading && <LoadingSkeleton variant={view === 'grid' ? 'grid' : 'rows'} count={8} />}

        {!isLoading && !isError && filteredCoins.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] py-16 text-center">
            <p className="text-white font-semibold">No coins match your filters</p>
            <p className="text-sm text-white/40">Try a different search term or switch filters.</p>
          </div>
        )}

        {!isLoading && !isError && filteredCoins.length > 0 && view === 'grid' && (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence>
              {filteredCoins.map((coin) => (
                <CoinCard
                  key={coin.symbol}
                  coin={coin}
                  isFavorite={watchlist.includes(coin.symbol)}
                  onToggleFavorite={toggleFavorite}
                  onOpenAlert={setAlertCoin}
                  flash={flashes[coin.symbol]}
                  variant="grid"
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!isLoading && !isError && filteredCoins.length > 0 && view === 'list' && (
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
            <div className="grid grid-cols-12 gap-3 px-4 py-3 border-b border-white/[0.06] text-[11px] font-medium uppercase tracking-wider text-white/35">
              <span className="col-span-6 sm:col-span-4">Asset</span>
              <span className="col-span-3 sm:col-span-2 text-right">Price</span>
              <span className="col-span-3 sm:col-span-2 text-right">24h Change</span>
              <span className="hidden md:block col-span-2 text-right">Trend</span>
              <span className="hidden sm:block col-span-1 text-right">Volume</span>
            </div>
            <AnimatePresence>
              {filteredCoins.map((coin) => (
                <CoinCard
                  key={coin.symbol}
                  coin={coin}
                  isFavorite={watchlist.includes(coin.symbol)}
                  onToggleFavorite={toggleFavorite}
                  onOpenAlert={setAlertCoin}
                  flash={flashes[coin.symbol]}
                  variant="list"
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* Watchlist section */}
      <section id="watchlist" ref={watchlistRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 scroll-mt-20">
        <div className="flex items-center gap-2 mb-5">
          <Star size={20} className="text-neon-purple" fill="#a855f7" />
          <h2 className="font-display text-2xl font-bold text-white">Your Watchlist</h2>
        </div>

        {watchlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] py-14 text-center">
            <p className="text-white font-semibold">Your watchlist is empty</p>
            <p className="text-sm text-white/40">Tap the star icon on any coin to add it here.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence>
              {coins
                .filter((c) => watchlist.includes(c.symbol))
                .map((coin) => (
                  <CoinCard
                    key={coin.symbol}
                    coin={coin}
                    isFavorite
                    onToggleFavorite={toggleFavorite}
                    onOpenAlert={setAlertCoin}
                    flash={flashes[coin.symbol]}
                    variant="grid"
                  />
                ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* Alerts section */}
      <section id="alerts" ref={alertsRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 scroll-mt-20">
        <h2 className="font-display text-2xl font-bold text-white mb-5">Price Alerts</h2>

        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] py-14 text-center">
            <p className="text-white font-semibold">No active alerts</p>
            <p className="text-sm text-white/40">Click the bell icon on any coin card to set one.</p>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] divide-y divide-white/[0.05] overflow-hidden">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-white">{alert.base}</span>
                  <span className="text-white/40">
                    price goes {alert.direction} {formatPrice(alert.targetPrice)}
                  </span>
                </div>
                <button
                  onClick={() => removeAlert(alert.id)}
                  className="text-white/30 hover:text-down transition-colors"
                  aria-label="Remove alert"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />

      <AlertModal coin={alertCoin} onClose={() => setAlertCoin(null)} onCreateAlert={handleCreateAlert} />
    </div>
  )
}

function StatCard({ icon: Icon, label, value, sub, accent = 'cyan' }) {
  const accentMap = {
    cyan: 'text-neon-cyan bg-neon-cyan/10',
    up: 'text-up bg-up-soft',
    down: 'text-down bg-down-soft',
    purple: 'text-neon-purple bg-neon-purple/10',
  }
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 flex items-center gap-3.5">
      <div className={classNames('flex h-10 w-10 items-center justify-center rounded-xl shrink-0', accentMap[accent])}>
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-white/40">{label}</p>
        <div className="flex items-center gap-1.5">
          <p className="font-display font-bold text-white text-lg truncate">{value}</p>
          {sub && <span className={classNames('text-xs font-mono', accentMap[accent].split(' ')[0])}>{sub}</span>}
        </div>
      </div>
    </div>
  )
}

function ConnectionBadge({ status }) {
  const config = {
    live: { icon: Wifi, label: 'Live', className: 'text-up bg-up-soft border-up/20' },
    connecting: { icon: RefreshCw, label: 'Connecting…', className: 'text-white/50 bg-white/5 border-white/10 [&_svg]:animate-spin' },
    reconnecting: { icon: RefreshCw, label: 'Reconnecting…', className: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20 [&_svg]:animate-spin' },
    error: { icon: WifiOff, label: 'Offline', className: 'text-down bg-down-soft border-down/20' },
  }
  const c = config[status] || config.connecting
  const Icon = c.icon
  return (
    <span className={classNames('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium', c.className)}>
      <Icon size={11} />
      {c.label}
    </span>
  )
}
