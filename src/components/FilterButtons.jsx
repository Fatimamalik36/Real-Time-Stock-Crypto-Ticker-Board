import { TrendingUp, TrendingDown, LayoutGrid, Star, ArrowDownUp, Rows3, LayoutGrid as GridIcon } from 'lucide-react'
import { classNames } from '../utils/helpers'
import { FILTERS, SORT_OPTIONS } from '../constants/coins'

const FILTER_TABS = [
  { key: FILTERS.ALL, label: 'All Coins', icon: LayoutGrid },
  { key: FILTERS.GAINERS, label: 'Gainers', icon: TrendingUp },
  { key: FILTERS.LOSERS, label: 'Losers', icon: TrendingDown },
  { key: FILTERS.FAVORITES, label: 'Favorites', icon: Star },
]

export default function FilterButtons({
  activeFilter,
  onFilterChange,
  sortBy,
  onSortChange,
  view,
  onViewChange,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 justify-between">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {FILTER_TABS.map((tab) => {
          const Icon = tab.icon
          const active = activeFilter === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => onFilterChange(tab.key)}
              className={classNames(
                'flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-all border',
                active
                  ? 'bg-gradient-to-r from-neon-violet/20 to-neon-blue/20 border-neon-violet/40 text-white shadow-glow'
                  : 'border-white/10 text-white/55 hover:text-white hover:border-white/20 bg-white/[0.02]'
              )}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="relative">
          <ArrowDownUp
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/35"
          />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="appearance-none rounded-lg border border-white/10 bg-white/[0.03] py-2 pl-8 pr-8 text-xs font-medium text-white/70 outline-none focus:border-neon-violet/50 cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-base-850">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="hidden sm:flex items-center rounded-lg border border-white/10 bg-white/[0.02] p-0.5">
          <button
            onClick={() => onViewChange('grid')}
            className={classNames(
              'p-1.5 rounded-md transition-colors',
              view === 'grid' ? 'bg-white/10 text-white' : 'text-white/35 hover:text-white/70'
            )}
            aria-label="Grid view"
          >
            <GridIcon size={15} />
          </button>
          <button
            onClick={() => onViewChange('list')}
            className={classNames(
              'p-1.5 rounded-md transition-colors',
              view === 'list' ? 'bg-white/10 text-white' : 'text-white/35 hover:text-white/70'
            )}
            aria-label="List view"
          >
            <Rows3 size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
