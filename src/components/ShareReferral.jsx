import { useState } from 'react'

function ShareReferral({ referral }) {
  const [copiedField, setCopiedField] = useState(null)

  if (!referral) return null

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // Fallback for older browsers (e.g., IE11 or older Safari versions)
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    }
  }

  return (
    <section className="section" role="region" aria-label="Share referral">
      <h2 className="section-title">
        <span className="section-title-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
        </span>
        Refer friends and earn more
      </h2>
      <div className="share-card">
        <div className="share-fields">
          <div className="share-field">
            <span className="share-field-label">Your Referral Link</span>
            <div className="share-field-row">
              <input
                className="share-field-input"
                type="text"
                value={referral.link}
                readOnly
                aria-label="Referral link"
              />
              <button
                className={`btn-copy ${copiedField === 'link' ? 'copied' : ''}`}
                onClick={() => handleCopy(referral.link, 'link')}
              >
                {copiedField === 'link' ? '✓ Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <div className="share-field">
            <span className="share-field-label">Your Referral Code</span>
            <div className="share-field-row">
              <input
                className="share-field-input"
                type="text"
                value={referral.code}
                readOnly
                aria-label="Referral code"
              />
              <button
                className={`btn-copy ${copiedField === 'code' ? 'copied' : ''}`}
                onClick={() => handleCopy(referral.code, 'code')}
              >
                {copiedField === 'code' ? '✓ Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShareReferral
