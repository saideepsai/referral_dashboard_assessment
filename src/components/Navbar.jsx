import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    // clear session and redirect back to login
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="Go to dashboard home">
          <span className="navbar-brand-icon">G</span>
          Go Business
        </Link>
        <nav className="navbar-nav" aria-label="Primary">
          <Link to="/">Home</Link>
          <button className="btn-logout" onClick={handleLogout}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Log out
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
