import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Menu, X, Star, Bell, TrendingUp } from 'lucide-react'
import { classNames } from '../utils/helpers'

const LINKS = [
  { label: 'Markets', href: '#markets' },
  { label: 'Watchlist', href: '#watchlist' },
  { label: 'Alerts', href: '#alerts' },
  { label: 'About', href: '#about' },
]

export default function Navbar({ watchlistCount = 0, alertsCount = 0, onJumpToWatchlist, onJumpToAlerts }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={classNames(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-base-950/80 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-neon-violet to-neon-cyan shadow-glow">
              <Activity size={18} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Pulse
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={onJumpToAlerts}
              className="relative flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm font-medium text-white/70 hover:text-white hover:border-white/20 transition-colors"
            >
              <Bell size={15} />
              Alerts
              {alertsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neon-purple text-[10px] font-bold text-white">
                  {alertsCount}
                </span>
              )}
            </button>
            <button
              onClick={onJumpToWatchlist}
              className="relative flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-neon-violet to-neon-blue px-3.5 py-2 text-sm font-semibold text-white shadow-glow hover:brightness-110 transition-all"
            >
              <Star size={15} />
              Watchlist
              {watchlistCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-white/25 px-1 text-[10px] font-bold text-white">
                  {watchlistCount}
                </span>
              )}
            </button>
          </div>

          <button
            className="md:hidden text-white/70 hover:text-white"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-white/[0.06] bg-base-950/95 backdrop-blur-xl"
        >
          <div className="flex flex-col px-4 py-3 gap-1">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => {
                  setOpen(false)
                  onJumpToAlerts?.()
                }}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2.5 text-sm font-medium text-white/70"
              >
                <Bell size={14} /> Alerts
              </button>
              <button
                onClick={() => {
                  setOpen(false)
                  onJumpToWatchlist?.()
                }}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-neon-violet to-neon-blue px-3 py-2.5 text-sm font-semibold text-white"
              >
                <TrendingUp size={14} /> Watchlist
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  )
}
