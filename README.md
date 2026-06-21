# Go Business - Referral Dashboard

A React-based dashboard for managing and tracking referral partners, their earnings, and active services. 

## Features
- Secure login with JWT authentication
- Dashboard overview with key metrics
- Searchable and sortable referrals table
- Detailed view for individual referrals
- Quick copy for referral links and codes

## Tech Stack
- React 18
- Vite
- React Router DOM for routing
- js-cookie for token management
- Vanilla CSS (no heavy UI frameworks)

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

## Notes
- The API endpoints are currently pointing to a dev environment on AWS.
- Authentication uses a simple JWT stored in a cookie (`jwt_token`).
- Table pagination is handled client-side since the API doesn't currently support paginated requests.

---
*Built for Go Business coding assessment.*
