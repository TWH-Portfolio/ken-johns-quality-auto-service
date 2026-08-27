import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'twh-consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) setVisible(true)
  }, [])

  function accept(level: 'all' | 'necessary') {
    localStorage.setItem(STORAGE_KEY, level)
    setVisible(false)
    if (level === 'all' && typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
      })
    }
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-16 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-50 bg-steel border border-border p-4 shadow-xl">
      <p className="text-smoke/80 text-xs leading-relaxed mb-3">
        This site uses cookies for analytics.{' '}
        <Link to="/legal" className="text-brass underline">
          Privacy &amp; Terms
        </Link>
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => accept('all')}
          className="bg-brass text-iron px-3 py-1.5 text-xs font-semibold uppercase tracking-wider hover:brightness-110 transition-all"
        >
          Accept All
        </button>
        <button
          onClick={() => accept('necessary')}
          className="border border-border text-smoke/60 px-3 py-1.5 text-xs font-medium hover:text-smoke transition-colors"
        >
          Necessary Only
        </button>
      </div>
    </div>
  )
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}
