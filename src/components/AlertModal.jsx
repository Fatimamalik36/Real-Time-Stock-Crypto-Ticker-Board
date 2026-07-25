import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, BellRing, ArrowUp, ArrowDown } from 'lucide-react'
import { formatPrice, classNames } from '../utils/helpers'

export default function AlertModal({ coin, onClose, onCreateAlert }) {
  const [direction, setDirection] = useState('above')
  const [targetPrice, setTargetPrice] = useState(coin ? coin.price.toFixed(4) : '')

  if (!coin) return null

  function handleSubmit(e) {
    e.preventDefault()
    const value = parseFloat(targetPrice)
    if (Number.isNaN(value) || value <= 0) return
    onCreateAlert({ coin, direction, targetPrice: value })
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-sm rounded-2xl border border-white/10 bg-base-850 shadow-2xl shadow-black/50 overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <BellRing size={16} className="text-neon-cyan" />
              <h3 className="text-sm font-semibold text-white">Set price alert</h3>
            </div>
            <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
              <X size={17} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                style={{ background: `linear-gradient(135deg, ${coin.color[0]}, ${coin.color[1]})` }}
              >
                {coin.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{coin.name}</p>
                <p className="text-xs text-white/40 font-mono">Current: {formatPrice(coin.price)}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-2">Notify me when price is</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDirection('above')}
                  className={classNames(
                    'flex items-center justify-center gap-1.5 rounded-lg border py-2.5 text-sm font-medium transition-colors',
                    direction === 'above'
                      ? 'border-up/40 bg-up-soft text-up'
                      : 'border-white/10 text-white/50 hover:border-white/20'
                  )}
                >
                  <ArrowUp size={14} /> Above
                </button>
                <button
                  type="button"
                  onClick={() => setDirection('below')}
                  className={classNames(
                    'flex items-center justify-center gap-1.5 rounded-lg border py-2.5 text-sm font-medium transition-colors',
                    direction === 'below'
                      ? 'border-down/40 bg-down-soft text-down'
                      : 'border-white/10 text-white/50 hover:border-white/20'
                  )}
                >
                  <ArrowDown size={14} /> Below
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="target-price" className="block text-xs font-medium text-white/50 mb-2">
                Target price (USD)
              </label>
              <input
                id="target-price"
                type="number"
                step="any"
                min="0"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm font-mono text-white outline-none focus:border-neon-violet/50 focus:ring-2 focus:ring-neon-violet/20"
                placeholder="0.00"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-neon-violet to-neon-blue py-2.5 text-sm font-semibold text-white shadow-glow hover:brightness-110 transition-all"
            >
              Create alert
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
