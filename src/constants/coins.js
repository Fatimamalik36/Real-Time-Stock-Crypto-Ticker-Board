// Curated list of Binance USDT trading pairs shown on the board.
// symbol   -> Binance ticker symbol (used for the WebSocket stream)
// base     -> asset ticker shown in the UI
// name     -> full display name
// icon     -> single or double letter shown inside the coin avatar
// color    -> gradient pair used for the avatar background
export const TRACKED_COINS = [
  { symbol: 'BTCUSDT', base: 'BTC', name: 'Bitcoin', icon: 'B', color: ['#f7931a', '#ffb45c'] },
  { symbol: 'ETHUSDT', base: 'ETH', name: 'Ethereum', icon: 'E', color: ['#627eea', '#8fa4f3'] },
  { symbol: 'BNBUSDT', base: 'BNB', name: 'BNB', icon: 'B', color: ['#f3ba2f', '#ffd873'] },
  { symbol: 'SOLUSDT', base: 'SOL', name: 'Solana', icon: 'S', color: ['#9945ff', '#14f195'] },
  { symbol: 'XRPUSDT', base: 'XRP', name: 'XRP', icon: 'X', color: ['#25a768', '#5fd99a'] },
  { symbol: 'ADAUSDT', base: 'ADA', name: 'Cardano', icon: 'A', color: ['#0033ad', '#4d79ff'] },
  { symbol: 'DOGEUSDT', base: 'DOGE', name: 'Dogecoin', icon: 'D', color: ['#c2a633', '#e6c866'] },
  { symbol: 'AVAXUSDT', base: 'AVAX', name: 'Avalanche', icon: 'A', color: ['#e84142', '#ff7a7b'] },
  { symbol: 'DOTUSDT', base: 'DOT', name: 'Polkadot', icon: 'D', color: ['#e6007a', '#ff5cb8'] },
  { symbol: 'MATICUSDT', base: 'MATIC', name: 'Polygon', icon: 'M', color: ['#8247e5', '#b493ff'] },
  { symbol: 'LINKUSDT', base: 'LINK', name: 'Chainlink', icon: 'L', color: ['#2a5ada', '#6d97ff'] },
  { symbol: 'LTCUSDT', base: 'LTC', name: 'Litecoin', icon: 'L', color: ['#a6a9aa', '#d6d8d9'] },
  { symbol: 'TRXUSDT', base: 'TRX', name: 'TRON', icon: 'T', color: ['#ff0013', '#ff5c6b'] },
  { symbol: 'ATOMUSDT', base: 'ATOM', name: 'Cosmos', icon: 'A', color: ['#2e3148', '#6a6f9c'] },
  { symbol: 'UNIUSDT', base: 'UNI', name: 'Uniswap', icon: 'U', color: ['#ff007a', '#ff6cb8'] },
  { symbol: 'SHIBUSDT', base: 'SHIB', name: 'Shiba Inu', icon: 'S', color: ['#ffa409', '#ffcb6b'] },
  { symbol: 'ETCUSDT', base: 'ETC', name: 'Ethereum Classic', icon: 'E', color: ['#328332', '#5cbd5c'] },
  { symbol: 'XLMUSDT', base: 'XLM', name: 'Stellar', icon: 'X', color: ['#14b6ee', '#6cd8ff'] },
  { symbol: 'NEARUSDT', base: 'NEAR', name: 'NEAR Protocol', icon: 'N', color: ['#00ec97', '#6ffcc5'] },
  { symbol: 'APTUSDT', base: 'APT', name: 'Aptos', icon: 'A', color: ['#2dd8a7', '#8ff2d6'] },
]

// Binance combined-stream WebSocket base endpoint.
export const BINANCE_WS_BASE = 'wss://stream.binance.com:9443/stream?streams='

// REST endpoint used once on load to seed initial prices + 24h stats
// (the WebSocket then takes over for live updates).
export const BINANCE_REST_TICKER_24H = 'https://api.binance.com/api/v3/ticker/24hr'
export const BINANCE_REST_KLINES = 'https://api.binance.com/api/v3/klines'

export const FILTERS = {
  ALL: 'all',
  GAINERS: 'gainers',
  LOSERS: 'losers',
  FAVORITES: 'favorites',
}

export const SORT_OPTIONS = [
  { value: 'rank', label: 'Rank' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'change-desc', label: '24h Change: High to Low' },
  { value: 'change-asc', label: '24h Change: Low to High' },
  { value: 'volume-desc', label: 'Volume: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
]
