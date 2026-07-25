import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, XCircle, Info, Bell, X } from 'lucide-react'
import { generateId } from '../utils/helpers'

const ToastContext = createContext(null)

const ICONS = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
  alert: Bell,
}

const ACCENTS = {
  success: 'text-up border-up/30',
  error: 'text-down border-down/30',
  info: 'text-neon-cyan border-neon-cyan/30',
  alert: 'text-neon-purple border-neon-purple/30',
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timersRef = useRef({})

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    clearTimeout(timersRef.current[id])
    delete timersRef.current[id]
  }, [])

  const push = useCallback(
    ({ type = 'info', title, message, duration = 4500 }) => {
      const id = generateId()
      setToasts((prev) => [...prev, { id, type, title, message }])
      timersRef.current[id] = setTimeout(() => dismiss(id), duration)
      return id
    },
    [dismiss]
  )

  return (
    <ToastContext.Provider value={{ push, dismiss }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-[calc(100%-2rem)] sm:w-96">
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon = ICONS[t.type] || Info
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.95 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-base-850/95 backdrop-blur-xl px-4 py-3.5 shadow-2xl shadow-black/40 ${ACCENTS[t.type]}`}
              >
                <Icon size={18} className="mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  {t.title && <p className="text-sm font-semibold text-white/90 truncate">{t.title}</p>}
                  {t.message && <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{t.message}</p>}
                </div>
                <button
                  onClick={() => dismiss(t.id)}
                  className="shrink-0 text-white/30 hover:text-white/70 transition-colors"
                  aria-label="Dismiss notification"
                >
                  <X size={15} />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a ToastProvider')
  return ctx
}
