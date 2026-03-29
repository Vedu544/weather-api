import { useSelector } from 'react-redux'
import { convertTemp, unitSymbol } from '../../utils/tempConverter'
import { formatDay, formatHour, formatDate } from '../../utils/dateFormatter'
import HourlyChart from './HourlyChart'
import DailyForecast from './DailyForecast'
import StatsPanel from './StatsPanel'
import PrecipitationChart from '../Charts/PrecipitationChart'
import WindChart from '../Charts/WindChart'
function DetailedModal({ cityName, onClose, unit }) {
  const cityData = useSelector((state) => state.weather.cities[cityName])

  if (!cityData) return null

  const { current, forecast } = cityData
  const symbol = unitSymbol(unit)
  const temp = convertTemp(current.current.temp_c, unit)
  const condition = current.current.condition.text
  const icon = current.current.condition.icon

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{
          background: '#0a1020',
          border: '1px solid var(--border-card)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between p-6 pb-4"
          style={{ borderBottom: '1px solid var(--border-card)' }}>
          <div className="flex items-center gap-4">
            <img src={`https:${icon}`} alt={condition} className="w-14 h-14" />
            <div>
              <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {cityName}
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{condition}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="temp-display text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {temp}{symbol}
            </span>
            <button
              onClick={onClose}
              className="text-xl mt-1 transition-opacity hover:opacity-60"
              style={{ color: 'var(--text-secondary)' }}
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats Panel */}
          <StatsPanel current={current} />

          {/* Hourly Chart */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'var(--text-secondary)' }}>
              Hourly Temperature
            </h3>
            <HourlyChart forecast={forecast} unit={unit} />
          </div>

          {/* Daily Forecast */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'var(--text-secondary)' }}>
              7-Day Forecast
            </h3>
            <DailyForecast forecast={forecast} unit={unit} />
          </div>


          {/* Precipitation Chart */}
<div>
  <h3 className="text-sm font-semibold uppercase tracking-widest mb-4"
    style={{ color: 'var(--text-secondary)' }}>
    Precipitation
  </h3>
  <PrecipitationChart forecast={forecast} />
</div>

{/* Wind Chart */}
<div>
  <h3 className="text-sm font-semibold uppercase tracking-widest mb-4"
    style={{ color: 'var(--text-secondary)' }}>
    Wind Speed
  </h3>
  <WindChart forecast={forecast} />
</div>
        </div>
      </div>
    </div>
  )
}

export default DetailedModal