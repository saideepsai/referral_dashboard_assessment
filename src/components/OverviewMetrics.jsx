function OverviewMetrics({ metrics }) {
  if (!metrics?.length) return null

  return (
    <section className="section" role="region" aria-label="Overview metrics">
      <h2 className="section-title">
        <span className="section-title-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
            <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
          </svg>
        </span>
        Overview
      </h2>
      <div className="metrics-grid">
        {metrics.map((metric) => (
          <div className="metric-card" key={metric.id}>
            <div className="metric-label">{metric.label}</div>
            <div className="metric-value">{metric.value}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OverviewMetrics
