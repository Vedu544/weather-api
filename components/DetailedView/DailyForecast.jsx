import { convertTemp, unitSymbol } from '../../utils/tempConverter'
import { formatDay, formatDate } from '../../utils/dateFormatter'

function DailyForecast({ forecast, unit }) {
  const symbol = unitSymbol(unit)
  const days = forecast.forecast.forecastday

  return (
    <div className="grid grid-cols-2 sm:grid-cols-7 gap-3">
      {days.map((day) => {
        const maxTemp = convertTemp(day.day.maxtemp_c, unit)
        const minTemp = convertTemp(day.day.mintemp_c, unit)
        const icon = day.day.condition.icon
        const condition = day.day.condition.text
        const date = day.date_epoch

        return (
          <div key={day.date}
            className="rounded-xl p-3 text-center"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-card)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--text-secondary)' }}>
              {formatDay(date)}
            </p>
            <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
              {formatDate(date)}
            </p>
            <img src={`https:${icon}`} alt={condition} className="w-10 h-10 mx-auto mb-2" />
            <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {maxTemp}{symbol}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {minTemp}{symbol}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default DailyForecast