import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <div className="notfound-code">404</div>
        <h1 className="notfound-title">Page not found</h1>
        <Link to="/" className="btn-primary-link">
          Back to dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
