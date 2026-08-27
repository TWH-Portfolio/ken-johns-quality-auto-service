import { Link } from 'react-router-dom'
import { Phone, ChevronRight } from 'lucide-react'
import Seo from '../components/Seo'
import site from '../content/site.json'

export default function Home() {
  return (
    <>
      <Seo
        title="Ken and Johns Quality Auto Service | Auto Repair in Boise, ID"
        description="Full-service auto repair on Bond St in Boise. Brakes, diagnostics, oil changes, A/C, and more. 4.8 stars from 85 Google reviews. Written estimates before we start."
        path="/"
      />

      {/* ── HERO ── */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1920&q=80"
          alt="Mechanic hands working on a car engine with a wrench"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ animation: 'ken-burns 12s ease-out forwards' }}
          loading="eager"
          fetchPriority="high"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220,18%,12%)] via-[hsl(220,18%,12%,0.6)] to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pb-16 md:pb-24 pt-40 w-full">
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-4">
            Bond St, Boise &middot; {site.business.rating}&star; from {site.business.reviewCount} reviews
          </p>
          <h1 className="h-display text-4xl md:text-6xl lg:text-7xl text-smoke max-w-3xl">
            YOUR MECHANIC<br />ON BOND STREET
          </h1>
          <p className="mt-6 text-smoke/70 max-w-lg text-base leading-relaxed">
            Written estimates before we touch anything. We call before extras.
            All makes, all models, six days a week.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={site.business.phoneHref}
              className="inline-flex items-center gap-2 bg-brass text-iron px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:brightness-110 transition-all"
            >
              <Phone size={16} strokeWidth={2} />
              Call {site.business.phone}
            </a>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 border border-smoke/30 text-smoke px-6 py-3 text-sm font-medium hover:border-brass hover:text-brass transition-all"
            >
              See All Services <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-brass" aria-label="Quick stats">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-iron">
          {site.stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="h-display text-2xl md:text-3xl">
                {s.value}<span className="text-lg">{s.unit}</span>
              </p>
              <p className="text-xs uppercase tracking-wider mt-1 text-iron/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="section-py" style={{ background: 'hsl(var(--iron))' }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-3">What We Do</p>
          <h2 className="h-display text-3xl md:text-4xl text-smoke mb-3">
            SIX SERVICES. STRAIGHT ANSWERS.
          </h2>
          <p className="text-smoke/50 max-w-xl mb-12">
            Every job starts with a diagnosis you can understand and an estimate you approve
            before we pick up a wrench.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'hsl(var(--border))' }}>
            {site.services.map((s, i) => (
              <div
                key={i}
                className="p-6 group transition-colors duration-180"
                style={{ background: 'hsl(var(--card))' }}
              >
                <p className="text-xs text-brass font-semibold uppercase tracking-wider mb-2">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="h-display text-lg text-smoke mb-3">{s.title}</h3>
                <p className="text-smoke/55 text-sm leading-relaxed">{s.body}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 text-brass text-xs mt-4 uppercase tracking-wider font-medium group-hover:gap-2 transition-all"
                >
                  Details <ChevronRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-py" style={{ background: 'hsl(var(--steel))' }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-3">From Customers</p>
          <h2 className="h-display text-3xl md:text-4xl text-smoke mb-12">
            WHAT BOISE DRIVERS SAY
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {site.testimonials.slice(0, 6).map((t, i) => (
              <blockquote
                key={i}
                className="border-l-2 border-brass pl-5 py-2"
              >
                <p className="text-smoke/70 text-sm leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-3 flex flex-col gap-0.5">
                  <cite className="text-smoke text-sm not-italic font-medium">{t.author}</cite>
                  <span className="text-smoke/40 text-xs">{t.detail} &middot; {t.date}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section-py" style={{ background: 'hsl(var(--iron))' }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-3">How It Works</p>
          <h2 className="h-display text-3xl md:text-4xl text-smoke mb-12">
            DROP OFF. INSPECT. CALL. FIX.
          </h2>

          <div className="grid md:grid-cols-4 gap-px" style={{ background: 'hsl(var(--border))' }}>
            {site.process.map((p) => (
              <div key={p.step} className="p-6" style={{ background: 'hsl(var(--card))' }}>
                <p className="h-display text-4xl text-brass/30 mb-3">{p.step}</p>
                <h3 className="h-display text-base text-smoke mb-2">{p.title}</h3>
                <p className="text-smoke/50 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="section-py bg-brass text-iron">
        <div className="max-w-6xl mx-auto px-5 md:px-8 text-center">
          <h2 className="h-display text-3xl md:text-4xl mb-4">
            NEED AN ESTIMATE?
          </h2>
          <p className="max-w-md mx-auto mb-8 text-iron/70">
            Tell us what the car is doing. We will tell you what it needs and what it costs
            before any work starts.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={site.business.phoneHref}
              className="inline-flex items-center gap-2 bg-iron text-smoke px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-steel transition-colors"
            >
              <Phone size={16} />
              {site.business.phone}
            </a>
            <Link
              to="/contact"
              className="border-2 border-iron text-iron px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-iron hover:text-smoke transition-all"
            >
              Send a Message
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
