import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import { formatDay } from '../../utils/dateFormatter'

function WindChart({ forecast }) {
  const days = forecast.forecast.forecastday

  const data = days.map((day) => ({
    day: formatDay(day.date_epoch),
    maxWind: day.day.maxwind_kph,
    avgWind: day.day.avgvis_km,
  }))

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl px-4 py-3"
          style={{
            background: '#0f1829',
            border: '1px solid var(--border-card)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          }}>
          <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>{label}</p>
          <p className="text-sm font-bold" style={{ color: '#a78bfa' }}>
            Max: {payload[0]?.value} km/h
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="rounded-xl p-4"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-card)' }}>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <defs>
            <linearGradient id="windGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis
            dataKey="day"
            tick={{ fill: '#7b8db0', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fill: '#7b8db0', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="maxWind"
            stroke="#a78bfa"
            strokeWidth={2}
            fill="url(#windGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex gap-6 mt-3 justify-center">
        <Legend color="#a78bfa" label="Max Wind Speed (km/h)" />
      </div>
    </div>
  )
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-6 h-0.5" style={{ background: color }} />
      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</span>
    </div>
  )
}

export default WindChart