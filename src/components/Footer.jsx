import { Activity, Github, Twitter, Linkedin } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Product',
    links: ['Live Markets', 'Watchlist', 'Price Alerts', 'API Status'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Changelog', 'System Status', 'Support'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Contact'],
  },
]

export default function Footer() {
  return (
    <footer id="about" className="relative border-t border-white/[0.06] bg-base-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <a href="#top" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-neon-violet to-neon-cyan">
                <Activity size={16} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display text-base font-bold text-white">Pulse</span>
            </a>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Real-time market intelligence for crypto traders — streaming live
              from Binance, straight to your screen.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-white/25 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Pulse. Market data provided by Binance. For informational purposes only — not financial advice.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
