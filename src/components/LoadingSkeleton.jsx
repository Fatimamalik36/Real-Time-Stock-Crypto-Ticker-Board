function ShimmerBlock({ className }) {
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-white/[0.06] ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  )
}

export function CoinCardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <ShimmerBlock className="h-10 w-10 rounded-full" />
          <div className="space-y-2">
            <ShimmerBlock className="h-3.5 w-16" />
            <ShimmerBlock className="h-3 w-10" />
          </div>
        </div>
        <ShimmerBlock className="h-6 w-6 rounded-md" />
      </div>
      <ShimmerBlock className="h-10 w-full mb-4" />
      <div className="flex items-end justify-between">
        <ShimmerBlock className="h-5 w-20" />
        <ShimmerBlock className="h-5 w-14" />
      </div>
    </div>
  )
}

export function CoinRowSkeleton() {
  return (
    <div className="grid grid-cols-12 items-center gap-3 px-4 py-3.5 border-b border-white/[0.05]">
      <div className="col-span-4 flex items-center gap-3">
        <ShimmerBlock className="h-8 w-8 rounded-full" />
        <ShimmerBlock className="h-3.5 w-24" />
      </div>
      <ShimmerBlock className="col-span-2 h-3.5 w-16 justify-self-end" />
      <ShimmerBlock className="col-span-2 h-3.5 w-14 justify-self-end" />
      <ShimmerBlock className="hidden md:block col-span-2 h-8 w-full" />
      <ShimmerBlock className="col-span-2 h-3.5 w-16 justify-self-end" />
    </div>
  )
}

export default function LoadingSkeleton({ variant = 'grid', count = 8 }) {
  if (variant === 'rows') {
    return (
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
        {Array.from({ length: count }).map((_, i) => (
          <CoinRowSkeleton key={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <CoinCardSkeleton key={i} />
      ))}
    </div>
  )
}
