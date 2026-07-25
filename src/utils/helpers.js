// Formats a number as USD currency, choosing sensible decimal precision
// for both very large (BTC) and very small (SHIB-style) prices.
export function formatPrice(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return '—'

  if (num === 0) return '$0.00'
  if (num >= 1000) {
    return num.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }
  if (num >= 1) {
    return num.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    })
  }
  // Sub-$1 assets (e.g. SHIB, DOGE) need more decimal places to be meaningful.
  return num.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 4,
    maximumFractionDigits: 8,
  })
}

// Compact formatting for large numbers like market cap / volume (e.g. 12.4B, 350.2M)
export function formatCompact(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return '—'
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(num)
}

export function formatPercent(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return '—'
  const sign = num > 0 ? '+' : ''
  return `${sign}${num.toFixed(2)}%`
}

export function classNames(...args) {
  return args.filter(Boolean).join(' ')
}

// Simple debounce for the search input.
export function debounce(fn, delay = 250) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export function formatTime(date) {
  if (!date) return '—'
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })
}

// Persist / read favorites (watchlist) from localStorage.
const WATCHLIST_KEY = 'pulse_watchlist_v1'

export function getStoredWatchlist() {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function setStoredWatchlist(list) {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list))
  } catch {
    // ignore write errors (e.g. private browsing)
  }
}

// Persist / read price alerts from localStorage.
const ALERTS_KEY = 'pulse_alerts_v1'

export function getStoredAlerts() {
  try {
    const raw = localStorage.getItem(ALERTS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function setStoredAlerts(list) {
  try {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(list))
  } catch {
    // ignore write errors
  }
}

export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
