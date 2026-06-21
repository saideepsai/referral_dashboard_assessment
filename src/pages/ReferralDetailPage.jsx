import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import Navbar from '../components/Navbar'

const BASE_URL = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

// Helper functions to keep the component body clean
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return dateStr.replace(/-/g, '/')
}

const formatProfit = (profit) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(profit)
}

function ReferralDetailPage() {
  const { id } = useParams()
  const [referral, setReferral] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetchReferral = async () => {
      try {
        const token = Cookies.get('jwt_token')
        const response = await fetch(`${BASE_URL}?id=${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          setNotFound(true)
          return
        }

        const json = await response.json()
        const data = json.data || json

        // The API is a bit messy - sometimes it returns an array of referrals,
        // and sometimes just a single object. We have to handle both cases here.
        let found = null
        
        if (data.referrals && Array.isArray(data.referrals)) {
          found = data.referrals.find((r) => String(r.id) === String(id))
        }
        
        // If data itself has an id matching, it means we got the exact object
        if (!found && data.id && String(data.id) === String(id)) {
          found = data
        }
        
        // Final fallback: check if it looks like a valid referral object
        if (!found && data.name && data.serviceName) {
          found = data
        }

        if (found) {
          setReferral(found)
        } else {
          setNotFound(true)
        }
      } catch {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }

    fetchReferral()
  }, [id])

  return (
    <div className="detail-page">
      <Navbar />
      <main className="detail-content">
        <div className="detail-inner">
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading referral details…</p>
            </div>
          ) : notFound ? (
            <div className="detail-not-found">
              <h1>Referral not found</h1>
              <Link to="/" className="btn-primary-link" style={{ marginTop: '24px', display: 'inline-flex' }}>
                ← Back to dashboard
              </Link>
            </div>
          ) : (
            <>
              <Link to="/" className="detail-back" aria-label="Back to dashboard">
                ← Back to dashboard
              </Link>
              <div className="detail-heading">
                <h1>Referral Details</h1>
                <p>Full information for this referral partner.</p>
              </div>
              <div className="detail-card">
                <h2>{referral.name}</h2>
                <dl className="detail-dl">
                  <dt>Referral ID</dt>
                  <dd>{referral.id}</dd>
                  <dt>Name</dt>
                  <dd>{referral.name}</dd>
                  <dt>Service Name</dt>
                  <dd>{referral.serviceName}</dd>
                  <dt>Date</dt>
                  <dd>{formatDate(referral.date)}</dd>
                  <dt>Profit</dt>
                  <dd>{formatProfit(referral.profit)}</dd>
                </dl>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default ReferralDetailPage
