import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import OverviewMetrics from '../components/OverviewMetrics'
import ServiceSummary from '../components/ServiceSummary'
import ShareReferral from '../components/ShareReferral'
import ReferralsTable from '../components/ReferralsTable'

const BASE_URL = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

function DashboardPage() {
  const [metrics, setMetrics] = useState([])
  const [serviceSummary, setServiceSummary] = useState(null)
  const [referral, setReferral] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // We wrap this in an async function to use await inside useEffect
    const loadDashboardData = async () => {
      try {
        const token = Cookies.get('jwt_token')
        const response = await fetch(BASE_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          let msg = `Error ${response.status}`
          try {
            const errBody = await response.json()
            if (errBody.message) msg = `${errBody.message} (${response.status})`
          } catch {
            // ignore parse error
          }
          throw new Error(msg)
        }

        const json = await response.json()
        
        // Handle inconsistent API response formats (sometimes nested under 'data')
        const payload = json.data || json
        
        setMetrics(payload.metrics || [])
        setServiceSummary(payload.serviceSummary || null)
        setReferral(payload.referral || null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  return (
    <div className="dashboard-page">
      <Navbar />
      <main className="dashboard-content">
        <div className="dashboard-inner">
          <div className="dashboard-header">
            <h1>Referral Dashboard</h1>
            <p>Track your referrals, earnings, and partner activity in one place.</p>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading dashboard data…</p>
            </div>
          ) : error ? (
            <div className="error-state" role="alert">
              {error}
            </div>
          ) : (
            <>
              <OverviewMetrics metrics={metrics} />
              <ServiceSummary serviceSummary={serviceSummary} />
              <ShareReferral referral={referral} />
              <ReferralsTable />
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default DashboardPage
