import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Ken and Johns Quality Auto Service"
        description="The page you are looking for does not exist."
        path="/404"
        noindex
      />
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'hsl(var(--iron))' }}
      >
        <div className="text-center px-5">
          <p className="h-display text-6xl text-brass mb-4">404</p>
          <h1 className="h-display text-2xl text-smoke mb-4">PAGE NOT FOUND</h1>
          <p className="text-smoke/50 mb-8 text-sm">
            This page does not exist. Head back to the homepage.
          </p>
          <Link
            to="/"
            className="inline-block bg-brass text-iron px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:brightness-110 transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </>
  )
}
