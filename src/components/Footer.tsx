import { Link } from 'react-router-dom'
import site from '../content/site.json'

export default function Footer() {
  return (
    <footer style={{ background: 'hsl(var(--steel))', borderTop: '3px solid hsl(var(--accent))' }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 grid gap-12 md:grid-cols-4">

        {/* Brand col */}
        <div className="md:col-span-2">
          <p className="h-display text-xl tracking-wider text-smoke">KEN & JOHNS</p>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-brass">
            Bond St, Boise
          </p>
          <p className="mt-4 max-w-md text-smoke/60 leading-relaxed text-sm">
            Full-service auto repair in {site.business.address.area}. Brakes, diagnostics,
            oil changes, A/C, steering, and scheduled maintenance. Written estimates
            on every job.
          </p>
          <p className="mt-5 text-smoke/40 text-xs italic">
            Inspect. Explain. Repair.
          </p>
        </div>

        {/* Visit col */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-4">Visit</p>
          <p className="text-smoke/75 text-sm">{site.business.address.street}</p>
          <p className="text-smoke/75 text-sm">
            {site.business.address.city}, {site.business.address.state} {site.business.address.zip}
          </p>
          <div className="mt-4 space-y-1 text-sm text-smoke/60">
            <p>{site.business.hours.weekday}</p>
            <p>{site.business.hours.saturday}</p>
            <p>{site.business.hours.sunday}</p>
          </div>
        </div>

        {/* Contact + nav col */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-4">Contact</p>
          <a href={site.business.phoneHref} className="block text-smoke/75 hover:text-brass transition-colors text-sm">
            {site.business.phone}
          </a>

          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-brass mb-3">Pages</p>
          <ul className="space-y-2 text-smoke/60 text-sm">
            <li><Link to="/about" className="hover:text-brass transition-colors">About</Link></li>
            <li><Link to="/services" className="hover:text-brass transition-colors">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-brass transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-brass transition-colors">Contact</Link></li>
            <li><Link to="/legal" className="hover:text-brass transition-colors">Privacy & Terms</Link></li>
          </ul>
        </div>
      </div>

      {/* Map */}
      <div className="border-t border-smoke/10">
        <iframe
          loading="lazy"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(site.business.address.full)}&output=embed&z=15`}
          width="100%"
          height="220"
          style={{ border: 0, display: 'block' }}
          title={`${site.business.name} location, ${site.business.address.full}`}
        />
      </div>

      {/* Copyright */}
      <div className="border-t border-smoke/10">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-6 flex flex-col md:flex-row gap-3 justify-between text-xs text-smoke/35">
          <p>&copy; {new Date().getFullYear()} {site.business.name}. All rights reserved.</p>
          <div className="flex flex-col md:flex-row gap-1 md:gap-4">
            <p>Boise, Idaho</p>
            <span>Concept preview by The Watering Hole. Not affiliated with or endorsed by {site.business.name}.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
