import { configureStore } from '@reduxjs/toolkit'
import weatherReducer from '../features/weather/weatherSlice'
import favoritesReducer from "../features/favorites/favoriteSlice"
import settingsReducer from '../features/settings/settingsSlice'
import authReducer from '../features/auth/authSlice'

const store = configureStore({
  reducer: {
    weather: weatherReducer,
    favorites: favoritesReducer,
    settings: settingsReducer,
    auth: authReducer,
  },
})

export default store