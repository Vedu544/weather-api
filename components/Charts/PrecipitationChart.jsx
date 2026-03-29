import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import { formatDay } from '../../utils/dateFormatter'

function PrecipitationChart({ forecast }) {
  const days = forecast.forecast.forecastday

  const data = days.map((day) => ({
    day: formatDay(day.date_epoch),
    rain: day.day.totalprecip_mm,
    chanceOfRain: day.day.daily_chance_of_rain,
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
          <p className="text-sm font-bold" style={{ color: '#06b6d4' }}>
            {payload[0]?.value} mm
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {payload[1]?.value}% chance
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
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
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
            tickFormatter={(v) => `${v}mm`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="rain" fill="#06b6d4" radius={[4, 4, 0, 0]} opacity={0.8} />
          <Bar dataKey="chanceOfRain" fill="#0284c7" radius={[4, 4, 0, 0]} opacity={0.4} />
        </BarChart>
      </ResponsiveContainer>
      <div className="flex gap-6 mt-3 justify-center">
        <Legend color="#06b6d4" label="Precipitation (mm)" />
        <Legend color="#0284c7" label="Chance of Rain (%)" />
      </div>
    </div>
  )
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm" style={{ background: color }} />
      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</span>
    </div>
  )
}

export default PrecipitationChart