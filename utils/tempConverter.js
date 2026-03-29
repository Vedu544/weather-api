export const toFahrenheit = (celsius) => Math.round((celsius * 9) / 5 + 32)

export const convertTemp = (temp, unit) => {
  if (unit === 'fahrenheit') return toFahrenheit(temp)
  return Math.round(temp)
}

export const unitSymbol = (unit) => (unit === 'fahrenheit' ? '°F' : '°C')