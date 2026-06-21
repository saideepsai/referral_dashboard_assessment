function ServiceSummary({ serviceSummary }) {
  if (!serviceSummary) return null

  // Map raw data to display format
  const items = [
    { label: 'Service', value: serviceSummary.service },
    { label: 'Your Referrals', value: serviceSummary.yourReferrals },
    { label: 'Active Referrals', value: serviceSummary.activeReferrals },
    { label: 'Total Ref. Earnings', value: serviceSummary.totalRefEarnings },
  ]

  return (
    <section className="section" role="region" aria-label="Service summary">
      <h2 className="section-title">
        <span className="section-title-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        </span>
        Service summary
      </h2>
      <div className="service-summary-card">
        <div className="service-summary-grid">
          {items.map((item) => (
            <div className="service-summary-item" key={item.label}>
              <div className="service-summary-label">{item.label}</div>
              <div className="service-summary-value">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceSummary
