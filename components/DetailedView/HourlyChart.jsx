import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import { convertTemp, unitSymbol } from '../../utils/tempConverter'
import { formatHour } from '../../utils/dateFormatter'

function HourlyChart({ forecast, unit }) {
  const symbol = unitSymbol(unit)

  // Get next 24 hours from forecast
  const hours = forecast.forecast.forecastday
    .flatMap((day) => day.hour)
    .filter((hour) => hour.time_epoch * 1000 >= Date.now())
    .slice(0, 24)

  const data = hours.map((hour) => ({
    time: formatHour(hour.time_epoch),
    temp: convertTemp(hour.temp_c, unit),
    feelsLike: convertTemp(hour.feelslike_c, unit),
    rain: hour.chance_of_rain,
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
          <p className="text-sm font-bold" style={{ color: '#3b82f6' }}>
            {payload[0]?.value}{symbol}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Feels {payload[1]?.value}{symbol}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="rounded-xl p-4"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-card)' }}>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis
            dataKey="time"
            tick={{ fill: '#7b8db0', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval={3}
          />
          <YAxis
            tick={{ fill: '#7b8db0', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}°`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#3b82f6' }}
          />
          <Line
            type="monotone"
            dataKey="feelsLike"
            stroke="#6366f1"
            strokeWidth={1.5}
            dot={false}
            strokeDasharray="4 4"
            activeDot={{ r: 3, fill: '#6366f1' }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-6 mt-3 justify-center">
        <Legend color="#3b82f6" label="Temperature" />
        <Legend color="#6366f1" label="Feels Like" dashed />
      </div>
    </div>
  )
}

function Legend({ color, label, dashed }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-6 h-0.5" style={{
        background: dashed ? 'none' : color,
        borderTop: dashed ? `2px dashed ${color}` : 'none'
      }} />
      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</span>
    </div>
  )
}

export default HourlyChart