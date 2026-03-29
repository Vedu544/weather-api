import { useState, useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { fetchWeatherData } from "../../features/weather/weatherThunks"
import { addFavorite } from '../../features/favorites/favoriteSlice'
import { searchCities } from '../../services/weatherApi'

function SearchBar() {
  const dispatch = useDispatch()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const debounceRef = useRef(null)
  const wrapperRef = useRef(null)

  // Debounced search
  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      setShowDropdown(false)
      return
    }

    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const data = await searchCities(query)
        setResults(data)
        setShowDropdown(true)
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 400)

    return () => clearTimeout(debounceRef.current)
  }, [query])

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (city) => {
    const cityName = city.name
    dispatch(fetchWeatherData(cityName))
    dispatch(addFavorite(cityName))
    setQuery('')
    setShowDropdown(false)
    setResults([])
  }

  return (
    <div ref={wrapperRef} className="relative max-w-md">
      {/* Input */}
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-card)',
        }}>
        <span style={{ color: 'var(--text-muted)' }}>🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="flex-1 bg-transparent outline-none text-sm"
          style={{ color: 'var(--text-primary)' }}
        />
        {loading && (
          <div className="w-4 h-4 rounded-full border-2 animate-spin"
            style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-50"
          style={{
            background: '#0f1829',
            border: '1px solid var(--border-card)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
          }}>
          {results.map((city, index) => (
            <button
              key={index}
              onClick={() => handleSelect(city)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all"
              style={{ borderBottom: index < results.length - 1 ? '1px solid var(--border-card)' : 'none' }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-card-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <span>📍</span>
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {city.name}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {city.region}{city.region && city.country ? ', ' : ''}{city.country}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* No results */}
      {showDropdown && results.length === 0 && !loading && query.length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl px-4 py-3"
          style={{
            background: '#0f1829',
            border: '1px solid var(--border-card)',
          }}>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No cities found</p>
        </div>
      )}
    </div>
  )
}

export default SearchBar