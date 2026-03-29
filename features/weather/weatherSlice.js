import { createSlice } from '@reduxjs/toolkit'
import { fetchWeatherData } from './weatherThunks'

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    cities: {},   // { "Mumbai": { current: {}, forecast: {}, lastFetched: timestamp } }
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        const { cityName, current, forecast } = action.payload
        state.cities[cityName] = {
          current,
          forecast,
          lastFetched: Date.now(),
        }
        state.loading = false
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default weatherSlice.reducer