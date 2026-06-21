import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'

const BASE_URL = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'
const ROWS_PER_PAGE = 10

// Shared formatters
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

function ReferralsTable() {
  const navigate = useNavigate()
  const [referrals, setReferrals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')
  const [currentPage, setCurrentPage] = useState(1)

  const fetchReferrals = useCallback(async (searchTerm, sortOrder) => {
    setLoading(true)
    setError(null)
    try {
      const token = Cookies.get('jwt_token')
      const params = new URLSearchParams()
      if (searchTerm) params.set('search', searchTerm)
      if (sortOrder) params.set('sort', sortOrder)
      const queryString = params.toString()
      const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL

      const response = await fetch(url, {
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
      const data = json.data || json
      const list = data.referrals || []
      setReferrals(list)
      setCurrentPage(1)
    } catch (err) {
      setError(err.message)
      setReferrals([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchReferrals(search, sort)
  }, [search, sort, fetchReferrals])

  // Simple debounce for search input to avoid spamming the API
  const [searchInput, setSearchInput] = useState('')
  
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchInput)
    }, 300)
    
    return () => clearTimeout(delayDebounceFn)
  }, [searchInput])

  // Pagination
  const totalItems = referrals.length
  const totalPages = Math.max(1, Math.ceil(totalItems / ROWS_PER_PAGE))
  const startIdx = (currentPage - 1) * ROWS_PER_PAGE
  const endIdx = Math.min(startIdx + ROWS_PER_PAGE, totalItems)
  const currentRows = referrals.slice(startIdx, endIdx)

  const handleRowClick = (id) => {
    navigate(`/referral/${id}`)
  }

  // Page number buttons
  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2))
    let end = Math.min(totalPages, start + maxVisible - 1)
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1)
    }
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    return pages
  }

  return (
    <section className="section" role="region" aria-label="All referrals">
      <h2 className="section-title">
        <span className="section-title-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </span>
        All referrals
      </h2>

      <div className="referrals-controls">
        <div className="search-wrapper">
          <span className="search-label">Search</span>
          <input
            className="search-input"
            type="text"
            placeholder="Name or service…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search referrals"
          />
        </div>
        <div className="sort-wrapper">
          <label htmlFor="sort-select">Sort by date</label>
          <select
            id="sort-select"
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </div>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading-state" style={{ padding: '48px 24px' }}>
            <div className="spinner"></div>
            <p>Loading referrals…</p>
          </div>
        ) : error ? (
          <div className="error-state" role="alert" style={{ margin: '16px', borderRadius: 'var(--radius-sm)' }}>
            {error}
          </div>
        ) : currentRows.length === 0 ? (
          <div className="table-empty">No matching entries</div>
        ) : (
          <table className="referrals-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Date</th>
                <th>Profit</th>
              </tr>
            </thead>
            <tbody>
              {currentRows.map((ref) => (
                <tr key={ref.id} onClick={() => handleRowClick(ref.id)} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') handleRowClick(ref.id) }}>
                  <td className="col-name">{ref.name}</td>
                  <td>{ref.serviceName}</td>
                  <td>{formatDate(ref.date)}</td>
                  <td className="col-profit">{formatProfit(ref.profit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && !error && totalItems > 0 && (
          <div className="pagination">
            <span className="pagination-info">
              Showing {startIdx + 1}–{endIdx} of {totalItems} entries
            </span>
            <div className="pagination-controls">
              <button
                className="pagination-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                Previous
              </button>
              {totalPages > 1 && getPageNumbers().map((page) => (
                <button
                  key={page}
                  className={`pagination-btn page-number ${page === currentPage ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
              <button
                className="pagination-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default ReferralsTable
