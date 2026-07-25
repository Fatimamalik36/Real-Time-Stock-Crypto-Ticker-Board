import { motion } from 'framer-motion'
import { ArrowRight, Zap, ShieldCheck, Radio } from 'lucide-react'
import { classNames, formatPrice, formatPercent } from '../utils/helpers'

const STATS = [
  { label: 'Assets Tracked', value: '20+' },
  { label: 'Update Latency', value: '<100ms' },
  { label: 'Data Source', value: 'Binance' },
  { label: 'Uptime', value: '99.9%' },
]

export default function Hero({ featured = [], onExplore }) {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Ambient gradient background */}
      <div className="pointer-events-none absolute inset-0 bg-aurora" />
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/60 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-up opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-up" />
              </span>
              Live market data · streaming now
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]"
            >
              Every tick,
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-violet via-neon-blue to-neon-cyan bg-[length:200%_auto] animate-gradient-x">
                the instant it happens.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-white/50 max-w-xl leading-relaxed"
            >
              Pulse streams live prices straight from the Binance WebSocket feed —
              sparkline charts, gainers &amp; losers, custom watchlists, and price
              alerts, all updating in real time without a single page refresh.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <button
                onClick={onExplore}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-neon-violet to-neon-blue px-6 py-3.5 text-sm font-semibold text-white shadow-glow hover:brightness-110 transition-all"
              >
                Explore the market
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#markets"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white/80 hover:text-white hover:border-white/25 transition-all"
              >
                <Radio size={16} />
                View live tape
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/40 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative animate-float"
          >
            <div className="absolute -inset-6 bg-gradient-to-br from-neon-violet/20 via-transparent to-neon-cyan/20 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl border border-white/10 bg-base-850/80 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <Zap size={15} className="text-neon-cyan" />
                  <span className="text-sm font-semibold text-white">Live Market Snapshot</span>
                </div>
                <ShieldCheck size={15} className="text-up" />
              </div>
              <div className="divide-y divide-white/[0.05]">
                {featured.length > 0
                  ? featured.slice(0, 5).map((coin) => {
                      const positive = coin.changePercent >= 0
                      return (
                        <div key={coin.symbol} className="flex items-center justify-between px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                              style={{ background: `linear-gradient(135deg, ${coin.color[0]}, ${coin.color[1]})` }}
                            >
                              {coin.icon}
                            </div>
                            <span className="text-sm font-medium text-white/80">{coin.base}</span>
                          </div>
                          <div className="flex items-center gap-3 font-mono text-sm">
                            <span className="text-white/70">{formatPrice(coin.price)}</span>
                            <span className={classNames('w-16 text-right', positive ? 'text-up' : 'text-down')}>
                              {formatPercent(coin.changePercent)}
                            </span>
                          </div>
                        </div>
                      )
                    })
                  : Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex items-center justify-between px-5 py-3.5 animate-pulse-slow">
                        <div className="h-3 w-16 rounded bg-white/10" />
                        <div className="h-3 w-20 rounded bg-white/10" />
                      </div>
                    ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
