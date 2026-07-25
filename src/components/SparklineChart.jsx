import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts'

// Minimal, axis-free sparkline used inside coin cards / rows.
// Color follows the 24h change direction (green/red) to match the ticker convention.
export default function SparklineChart({ data, isPositive = true, height = 48 }) {
  const color = isPositive ? '#22e08a' : '#ff4d6a'
  const gradientId = `spark-${isPositive ? 'up' : 'down'}-${Math.random().toString(36).slice(2, 8)}`

  if (!data || data.length < 2) {
    return (
      <div
        className="flex items-center justify-center text-[10px] text-white/25 font-mono"
        style={{ height }}
      >
        collecting data…
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.45} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <YAxis hide domain={['dataMin', 'dataMax']} />
        <Area
          type="monotone"
          dataKey="price"
          stroke={color}
          strokeWidth={1.75}
          fill={`url(#${gradientId})`}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
