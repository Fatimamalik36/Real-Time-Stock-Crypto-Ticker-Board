import { useEffect, useRef, useState, useCallback } from 'react'
import {
  TRACKED_COINS,
  BINANCE_WS_BASE,
  BINANCE_REST_TICKER_24H,
  BINANCE_REST_KLINES,
} from '../constants/coins'

const RECONNECT_DELAY_MS = 3000
const MAX_SPARKLINE_POINTS = 48

// Builds the combined-stream URL, one miniTicker stream per tracked symbol.
// e.g. wss://stream.binance.com:9443/stream?streams=btcusdt@miniTicker/ethusdt@miniTicker
function buildStreamUrl() {
  const streams = TRACKED_COINS.map((c) => `${c.symbol.toLowerCase()}@miniTicker`).join('/')
  return `${BINANCE_WS_BASE}${streams}`
}

// Seeds initial price / 24h stats via REST so the UI isn't empty
// while waiting for the first WebSocket tick.
async function fetchInitialSnapshot() {
  const symbolsParam = encodeURIComponent(JSON.stringify(TRACKED_COINS.map((c) => c.symbol)))
  const res = await fetch(`${BINANCE_REST_TICKER_24H}?symbols=${symbolsParam}`)
  if (!res.ok) throw new Error(`Binance REST error: ${res.status}`)
  return res.json()
}

// Seeds sparkline history (1h candles, last 48h) per symbol.
async function fetchSparkline(symbol) {
  const res = await fetch(
    `${BINANCE_REST_KLINES}?symbol=${symbol}&interval=1h&limit=${MAX_SPARKLINE_POINTS}`
  )
  if (!res.ok) throw new Error(`Binance klines error: ${res.status}`)
  const raw = await res.json()
  // kline shape: [openTime, open, high, low, close, volume, ...]
  return raw.map((k) => ({ t: k[0], price: parseFloat(k[4]) }))
}

export function useWebSocket() {
  const [coins, setCoins] = useState({}) // symbol -> coin data object
  const [status, setStatus] = useState('connecting') // connecting | live | reconnecting | error
  const [lastUpdated, setLastUpdated] = useState(null)
  const [error, setError] = useState(null)
  const [flashes, setFlashes] = useState({}) // symbol -> 'up' | 'down' (transient)

  const wsRef = useRef(null)
  const reconnectTimerRef = useRef(null)
  const flashTimersRef = useRef({})
  const mountedRef = useRef(true)

  const clearFlash = useCallback((symbol) => {
    setFlashes((prev) => {
      const next = { ...prev }
      delete next[symbol]
      return next
    })
  }, [])

  const triggerFlash = useCallback(
    (symbol, direction) => {
      setFlashes((prev) => ({ ...prev, [symbol]: direction }))
      clearTimeout(flashTimersRef.current[symbol])
      flashTimersRef.current[symbol] = setTimeout(() => clearFlash(symbol), 700)
    },
    [clearFlash]
  )

  // 1. Seed initial snapshot + sparklines from REST.
  useEffect(() => {
    mountedRef.current = true

    async function seed() {
      try {
        const snapshot = await fetchInitialSnapshot()
        const bySymbol = {}
        for (const item of snapshot) {
          const meta = TRACKED_COINS.find((c) => c.symbol === item.symbol)
          if (!meta) continue
          bySymbol[item.symbol] = {
            symbol: item.symbol,
            base: meta.base,
            name: meta.name,
            icon: meta.icon,
            color: meta.color,
            price: parseFloat(item.lastPrice),
            prevPrice: parseFloat(item.lastPrice),
            changePercent: parseFloat(item.priceChangePercent),
            high24h: parseFloat(item.highPrice),
            low24h: parseFloat(item.lowPrice),
            volume: parseFloat(item.quoteVolume),
            sparkline: [],
          }
        }
        if (mountedRef.current) {
          setCoins(bySymbol)
        }

        // Fetch sparklines in parallel, but don't block first paint.
        const results = await Promise.allSettled(
          TRACKED_COINS.map((c) => fetchSparkline(c.symbol))
        )
        if (!mountedRef.current) return
        setCoins((prev) => {
          const next = { ...prev }
          results.forEach((result, idx) => {
            const symbol = TRACKED_COINS[idx].symbol
            if (result.status === 'fulfilled' && next[symbol]) {
              next[symbol] = { ...next[symbol], sparkline: result.value }
            }
          })
          return next
        })
      } catch (err) {
        if (mountedRef.current) {
          setError(err.message || 'Failed to load market data')
          setStatus('error')
        }
      }
    }

    seed()
    return () => {
      mountedRef.current = false
    }
  }, [])

  // 2. Open the live WebSocket connection, with auto-reconnect.
  useEffect(() => {
    mountedRef.current = true

    function connect() {
      try {
        const ws = new WebSocket(buildStreamUrl())
        wsRef.current = ws

        ws.onopen = () => {
          if (!mountedRef.current) return
          setStatus('live')
          setError(null)
        }

        ws.onmessage = (event) => {
          if (!mountedRef.current) return
          try {
            const payload = JSON.parse(event.data)
            const data = payload.data
            if (!data || !data.s) return

            const symbol = data.s
            const newPrice = parseFloat(data.c)
            const open24h = parseFloat(data.o)
            const changePercent = open24h ? ((newPrice - open24h) / open24h) * 100 : 0

            setCoins((prev) => {
              const existing = prev[symbol]
              const meta = TRACKED_COINS.find((c) => c.symbol === symbol)
              if (!meta) return prev

              const prevPrice = existing ? existing.price : newPrice
              if (existing && newPrice !== prevPrice) {
                triggerFlash(symbol, newPrice > prevPrice ? 'up' : 'down')
              }

              const nextSparkline = existing?.sparkline?.length
                ? [...existing.sparkline.slice(-(MAX_SPARKLINE_POINTS - 1)), { t: data.E, price: newPrice }]
                : existing?.sparkline || []

              return {
                ...prev,
                [symbol]: {
                  symbol,
                  base: meta.base,
                  name: meta.name,
                  icon: meta.icon,
                  color: meta.color,
                  price: newPrice,
                  prevPrice,
                  changePercent,
                  high24h: parseFloat(data.h),
                  low24h: parseFloat(data.l),
                  volume: parseFloat(data.q),
                  sparkline: nextSparkline,
                },
              }
            })
            setLastUpdated(new Date())
          } catch {
            // ignore malformed messages
          }
        }

        ws.onerror = () => {
          if (!mountedRef.current) return
          setStatus('reconnecting')
        }

        ws.onclose = () => {
          if (!mountedRef.current) return
          setStatus('reconnecting')
          reconnectTimerRef.current = setTimeout(connect, RECONNECT_DELAY_MS)
        }
      } catch (err) {
        setError(err.message || 'WebSocket connection failed')
        setStatus('error')
        reconnectTimerRef.current = setTimeout(connect, RECONNECT_DELAY_MS)
      }
    }

    connect()

    return () => {
      mountedRef.current = false
      clearTimeout(reconnectTimerRef.current)
      if (wsRef.current) {
        wsRef.current.onclose = null // prevent reconnect loop on unmount
        wsRef.current.close()
      }
      Object.values(flashTimersRef.current).forEach(clearTimeout)
    }
  }, [triggerFlash])

  const coinList = Object.values(coins)

  return { coins: coinList, status, error, lastUpdated, flashes }
}
