import { createSlice } from '@reduxjs/toolkit'

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    unit: localStorage.getItem('unit') || 'celsius',
  },
  reducers: {
    toggleUnit: (state) => {
      state.unit = state.unit === 'celsius' ? 'fahrenheit' : 'celsius'
      localStorage.setItem('unit', state.unit)
    },
  },
})

export const { toggleUnit } = settingsSlice.actions
export default settingsSlice.reducer