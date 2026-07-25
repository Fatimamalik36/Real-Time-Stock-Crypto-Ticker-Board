import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Search coins by name or symbol…' }) {
  return (
    <div className="relative flex-1 min-w-0">
      <Search
        size={17}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-white/30 outline-none transition-all focus:border-neon-violet/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-neon-violet/20"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
          aria-label="Clear search"
        >
          <X size={15} />
        </button>
      )}
    </div>
  )
}
