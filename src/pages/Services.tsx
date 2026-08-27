import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Phone } from 'lucide-react'
import Seo from '../components/Seo'
import site from '../content/site.json'

export default function Services() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <>
      <Seo
        title="Services | Ken and Johns Quality Auto Service, Boise"
        description="Brakes, engine diagnostics, oil changes, A/C, steering and suspension, scheduled maintenance. Written estimates on every job. Boise, ID."
        path="/services"
      />

      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1747511578112-3d21e8b3d5d7?auto=format&fit=crop&w=1920&q=80"
          alt="Mechanic works on a car engine components"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220,18%,12%)] via-[hsl(220,18%,12%,0.7)] to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pb-12 pt-32 w-full">
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-3">Services</p>
          <h1 className="h-display text-4xl md:text-5xl text-smoke">
            WHAT WE WORK ON
          </h1>
          <p className="mt-4 text-smoke/60 max-w-lg">
            Every job gets a written estimate. No work starts without your approval.
          </p>
        </div>
      </section>

      {/* Service list */}
      <section className="section-py" style={{ background: 'hsl(var(--iron))' }}>
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <div className="space-y-px" style={{ background: 'hsl(var(--border))' }}>
            {site.services.map((s, i) => {
              const isOpen = expanded === i
              return (
                <div key={i} style={{ background: 'hsl(var(--card))' }}>
                  <button
                    onClick={() => setExpanded(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-brass/40 h-display text-lg">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h2 className="h-display text-lg text-smoke group-hover:text-brass transition-colors">
                          {s.title}
                        </h2>
                        <p className="text-smoke/45 text-sm mt-1 hidden md:block">{s.body}</p>
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-brass shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-0">
                      <p className="text-smoke/60 text-sm leading-relaxed md:hidden mb-3">{s.body}</p>
                      <p className="text-smoke/55 text-sm leading-relaxed max-w-prose">{s.more}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brass text-iron">
        <div className="max-w-6xl mx-auto px-5 md:px-8 text-center">
          <h2 className="h-display text-2xl md:text-3xl mb-3">NOT SURE WHAT YOUR CAR NEEDS?</h2>
          <p className="text-iron/70 max-w-md mx-auto mb-6">
            Describe what it is doing. We will figure out the rest.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={site.business.phoneHref}
              className="inline-flex items-center gap-2 bg-iron text-smoke px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-steel transition-colors"
            >
              <Phone size={16} />
              Call the Shop
            </a>
            <Link
              to="/contact"
              className="border-2 border-iron text-iron px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-iron hover:text-smoke transition-all"
            >
              Describe Your Issue
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
