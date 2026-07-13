import { useNavigate } from 'react-router-dom'
import { Home, SearchX } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'

export default function NotFound() {
  const navigate = useNavigate()
  usePageTitle('Faqja nuk u gjet – DigiFin')

  return (
    <div className="module-detail-page">
      <div className="container">
        <div className="not-found-page">
          <div className="not-found-icon" aria-hidden="true">
            <SearchX size={34} />
          </div>
          <div className="not-found-code">404</div>
          <h2>Faqja nuk u gjet</h2>
          <p>Kjo faqe nuk ekziston ose adresa URL është e gabuar.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            <Home size={16} />
            Kthehu në Ballina
          </button>
        </div>
      </div>
    </div>
  )
}
