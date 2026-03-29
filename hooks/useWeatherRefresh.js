import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchWeatherData } from '../features/weather/weatherThunks'

const useWeatherRefresh = (cities, intervalMs = 60000) => {
  const dispatch = useDispatch()

  useEffect(() => {
    if (!cities.length) return

    // Initial fetch for all cities
    cities.forEach((city) => dispatch(fetchWeatherData(city)))

    // Poll every 60s
    const interval = setInterval(() => {
      cities.forEach((city) => dispatch(fetchWeatherData(city)))
    }, intervalMs)

    return () => clearInterval(interval)
  }, [JSON.stringify(cities), dispatch, intervalMs])
}

export default useWeatherRefresh