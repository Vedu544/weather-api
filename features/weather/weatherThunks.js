import { createAsyncThunk } from '@reduxjs/toolkit'
import { getCurrentWeather, getForecast } from '../../services/weatherApi'

const CACHE_DURATION = 60 * 1000

export const fetchWeatherData = createAsyncThunk(
  'weather/fetchWeatherData',
  async (cityName, { getState, rejectWithValue }) => {
    try {
      const existing = getState().weather.cities[cityName]
      if (existing && Date.now() - existing.lastFetched < CACHE_DURATION) {
        return { cityName, current: existing.current, forecast: existing.forecast }
      }

      const [currentData, forecastData] = await Promise.all([
        getCurrentWeather(cityName),
        getForecast(cityName),
      ])

      return {
        cityName,
        current: currentData,
        forecast: forecastData,
      }
    } catch (err) {
      return rejectWithValue(err.response?.data?.error?.message || err.message)
    }
  }
)
