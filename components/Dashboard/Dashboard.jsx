import { useSelector, useDispatch } from 'react-redux'
import CityCard from './CityCard'
import SearchBar from '../Search/SearchBar'
import useWeatherRefresh from '../../hooks/useWeatherRefresh'
import DEFAULT_CITIES from '../../constants/defaultCities'
import { toggleUnit } from '../../features/settings/settingsSlice'
import { logOut } from "../../services/firebase"

function Dashboard() {
  const favorites = useSelector((state) => state.favorites.cities)
  const unit = useSelector((state) => state.settings.unit)
  const user = useSelector((state) => state.auth.user)

  const citiesToShow = favorites.length > 0 ? favorites : DEFAULT_CITIES
  useWeatherRefresh(citiesToShow)

  return (
    <div className="min-h-screen px-8 py-10 max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            ⛅ Weather Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Real-time weather across your cities
          </p>
        </div>

        <div className="flex items-center gap-4">
          <UnitToggle />
          {/* User info */}
          <div className="flex items-center gap-3">
            {user?.photo && (
              <div className="relative group">
                <img
                  src={user.photo}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full cursor-pointer"
                />
                {/* Tooltip */}
                <div
                  className="absolute right-0 top-10 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    background: '#0f1829',
                    border: '1px solid var(--border-card)',
                    color: 'var(--text-primary)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                  }}
                >
                  {user.name}
                </div>
              </div>
            )}
            <button
              onClick={logOut}
              className="text-xs px-3 py-2 rounded-lg transition-all"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-card)',
                color: 'var(--text-secondary)',
              }}>
              Sign out
            </button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-10">
        <SearchBar />
      </div>

      {/* City Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-2 ml-3 mr-3">
        {citiesToShow.map((city) => (
          <CityCard key={city} cityName={city} unit={unit} />
        ))}
      </div>
    </div>
  )
}

// Inline UnitToggle component
function UnitToggle() {
  const dispatch = useDispatch()
  const unit = useSelector((state) => state.settings.unit)

  return (
    <button
      onClick={() => dispatch(toggleUnit())}
      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-card)',
        color: 'var(--text-primary)',
      }}
    >
      <span style={{ color: unit === 'celsius' ? 'var(--accent)' : 'var(--text-secondary)' }}>°C</span>
      <span style={{ color: 'var(--text-muted)' }}>|</span>
      <span style={{ color: unit === 'fahrenheit' ? 'var(--accent)' : 'var(--text-secondary)' }}>°F</span>
    </button>
  )
}

export default Dashboard