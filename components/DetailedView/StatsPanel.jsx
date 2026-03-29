function StatsPanel({ current }) {
  const c = current.current

  const stats = [
    { label: 'Humidity', value: `${c.humidity}%`, icon: '💧' },
    { label: 'Wind Speed', value: `${c.wind_kph} km/h`, icon: '💨' },
    { label: 'Wind Dir', value: c.wind_dir, icon: '🧭' },
    { label: 'Pressure', value: `${c.pressure_mb} mb`, icon: '🌡️' },
    { label: 'Visibility', value: `${c.vis_km} km`, icon: '👁️' },
    { label: 'UV Index', value: c.uv, icon: '☀️' },
    { label: 'Cloud Cover', value: `${c.cloud}%`, icon: '☁️' },
    { label: 'Dew Point', value: `${c.dewpoint_c}°C`, icon: '🌿' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl p-4"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-card)' }}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{stat.icon}</span>
            <p className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              {stat.label}
            </p>
          </div>
          <p className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export default StatsPanel