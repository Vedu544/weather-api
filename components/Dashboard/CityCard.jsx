import { useSelector, useDispatch } from 'react-redux'
import { addFavorite, removeFavorite } from "../../features/favorites/favoriteSlice"
import { convertTemp, unitSymbol } from '../../utils/tempConverter'
import { useState } from 'react'
import DetailedModal from "../DetailedView/DetailedModal"


function CityCard({ cityName, unit }) {
  const dispatch = useDispatch()
  const cityData = useSelector((state) => state.weather.cities[cityName])
  const favorites = useSelector((state) => state.favorites.cities)
  const isFavorite = favorites.includes(cityName)
  const [modalOpen, setModalOpen] = useState(false)

  const toggleFavorite = (e) => {
    e.stopPropagation()
    isFavorite ? dispatch(removeFavorite(cityName)) : dispatch(addFavorite(cityName))
  }

  // Skeleton loader while data is fetching
  if (!cityData) {
    return (
      <div className="glass-card p-6 animate-pulse">
        <div className="h-3 rounded mb-4" style={{ background: 'var(--bg-card-hover)', width: '50%' }} />
        <div className="h-12 rounded mb-4" style={{ background: 'var(--bg-card-hover)', width: '40%' }} />
        <div className="h-3 rounded mb-6" style={{ background: 'var(--bg-card-hover)', width: '70%' }} />
        <div className="flex justify-between pt-4" style={{ borderTop: '1px solid var(--border-card)' }}>
          <div className="h-3 rounded" style={{ background: 'var(--bg-card-hover)', width: '20%' }} />
          <div className="h-3 rounded" style={{ background: 'var(--bg-card-hover)', width: '20%' }} />
          <div className="h-3 rounded" style={{ background: 'var(--bg-card-hover)', width: '20%' }} />
        </div>
      </div>
    )
  }

  const { current } = cityData
  const temp = convertTemp(current.current.temp_c, unit)
  const condition = current.current.condition.text
  const icon = current.current.condition.icon
  const humidity = current.current.humidity
  const windKph = current.current.wind_kph
  const feelsLike = convertTemp(current.current.feelslike_c, unit)
  const symbol = unitSymbol(unit)

  return (
    <>
      <div
        className="glass-card p-6 cursor-pointer relative overflow-hidden"
        onClick={() => setModalOpen(true)}
      >
        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 text-lg transition-transform hover:scale-110"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>

        {/* City Name */}
        <h2 className="text-xs font-semibold uppercase tracking-widest mb-2"
          style={{ color: 'var(--text-secondary)' }}>
          {cityName}
        </h2>

        {/* Temperature */}
        <div className="flex items-end gap-2 my-3">
          <span className="temp-display text-6xl font-bold leading-none"
            style={{ color: 'var(--text-primary)' }}>
            {temp}
          </span>
          <span className="text-2xl mb-1" style={{ color: 'var(--text-secondary)' }}>
            {symbol}
          </span>
        </div>

        {/* Condition */}
        <div className="flex items-center gap-2 mb-4">
          <img src={`https:${icon}`} alt={condition} className="w-8 h-8" />
          <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{condition}</span>
        </div>

        {/* Stats Row */}
        <div className="flex justify-between pt-4"
          style={{ borderTop: '1px solid var(--border-card)' }}>
          <StatItem label="Humidity" value={`${humidity}%`} />
          <StatItem label="Wind" value={`${windKph} km/h`} />
          <StatItem label="Feels" value={`${feelsLike}${symbol}`} />
        </div>
      </div>

      {/* Detailed Modal placeholder */}
      {modalOpen && (
        <DetailedModal
          cityName={cityName}
          unit={unit}
          onClose={() => setModalOpen(false)}
        />
      )}

    </>
  )
}

function StatItem({ label, value }) {
  return (
    <div className="text-center">
      <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
      <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{value}</p>
    </div>
  )
}

export default CityCard