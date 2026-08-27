import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import site from '../content/site.json'

export default function About() {
  return (
    <>
      <Seo
        title="About Ken and Johns Quality Auto Service | Boise, ID"
        description="Independent auto repair on Bond St in Boise. All makes, all models, six days a week. Written estimates and honest diagnostics."
        path="/about"
      />

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1771340012378-3c86cb649193?auto=format&fit=crop&w=1920&q=80"
          alt="Mechanic inspecting a car engine with hood open"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220,18%,12%)] via-[hsl(220,18%,12%,0.65)] to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pb-12 pt-32 w-full">
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-3">About</p>
          <h1 className="h-display text-4xl md:text-5xl text-smoke max-w-2xl">
            THE SHOP ON BOND ST
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="section-py" style={{ background: 'hsl(var(--iron))' }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brass mb-3">How We Work</p>
            <h2 className="h-display text-2xl md:text-3xl text-smoke mb-6">
              DIAGNOSE FIRST. ESTIMATE SECOND. REPAIR THIRD.
            </h2>
            <div className="space-y-4 text-smoke/65 leading-relaxed">
              <p>
                Ken and Johns Quality Auto Service is an independent shop at 5417 Bond St
                in Boise. We handle brakes, diagnostics, oil changes, A/C, steering, suspension,
                and scheduled maintenance on all makes and models.
              </p>
              <p>
                The process is simple. You tell us what the car is doing. We look at it, run
                the tests, and call you with a written estimate. No work starts until you say go.
                If something changes mid-repair, we call again.
              </p>
              <p>
                We are open six days a week. Saturdays included.
                Walk-ins welcome. Appointments preferred.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Credentials */}
            <div className="border border-border p-6" style={{ background: 'hsl(var(--card))' }}>
              <p className="text-xs uppercase tracking-[0.2em] text-brass mb-4">Shop Details</p>
              <ul className="space-y-3 text-smoke/70 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-brass font-semibold mt-0.5">01</span>
                  <span>All makes and models. Foreign and domestic.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brass font-semibold mt-0.5">02</span>
                  <span>Written estimates before work starts. Always.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brass font-semibold mt-0.5">03</span>
                  <span>We show you the worn part. You see what we see.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brass font-semibold mt-0.5">04</span>
                  <span>4.8 stars from {site.business.reviewCount} Google reviews.</span>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="border border-border p-6" style={{ background: 'hsl(var(--card))' }}>
              <p className="text-xs uppercase tracking-[0.2em] text-brass mb-4">Hours</p>
              <div className="space-y-2 text-smoke/70 text-sm">
                <p>{site.business.hours.weekday}</p>
                <p>{site.business.hours.saturday}</p>
                <p>{site.business.hours.sunday}</p>
              </div>
              <p className="mt-4 text-smoke/45 text-xs">
                Walk-ins welcome. For longer jobs, call ahead so we can block the bay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brass text-iron">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="h-display text-2xl md:text-3xl">QUESTIONS ABOUT YOUR CAR?</h2>
            <p className="mt-2 text-iron/70">Call or stop by. We will take a look.</p>
          </div>
          <Link
            to="/contact"
            className="bg-iron text-smoke px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-steel transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  )
}
