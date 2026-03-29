import axios from 'axios'

const BASE_URL = 'https://api.weatherapi.com/v1'
const API_KEY = import.meta.env.VITE_WEATHERAPI_KEY

export const getCurrentWeather = async (cityName) => {
  const response = await axios.get(`${BASE_URL}/current.json`, {
    params: {
      key: API_KEY,
      q: cityName,
      aqi: 'no',
    },
  })
  return response.data
}

export const getForecast = async (cityName) => {
  const response = await axios.get(`${BASE_URL}/forecast.json`, {
    params: {
      key: API_KEY,
      q: cityName,
      days: 7,
      aqi: 'no',
      alerts: 'no',
    },
  })
  return response.data
}

export const searchCities = async (query) => {
  const response = await axios.get(`${BASE_URL}/search.json`, {
    params: {
      key: API_KEY,
      q: query,
    },
  })
  return response.data
}