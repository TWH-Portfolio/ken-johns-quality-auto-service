import { Link } from 'react-router-dom'
import site from '../content/site.json'

export default function StickyCallBar() {
  return (
    <div className="sticky-call-bar">
      <a href={site.business.phoneHref} className="font-semibold text-sm">
        Call {site.business.phone}
      </a>
      <Link
        to="/contact"
        className="bg-iron text-smoke px-3 py-2 text-xs font-semibold uppercase tracking-wider"
      >
        Request Estimate
      </Link>
    </div>
  )
}
