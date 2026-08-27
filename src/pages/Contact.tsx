import { useState, type FormEvent } from 'react'
import { Phone, MapPin, Clock } from 'lucide-react'
import Seo from '../components/Seo'
import site from '../content/site.json'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget
    const honeypot = (form.elements.namedItem('company_website') as HTMLInputElement).value
    if (honeypot) {
      e.preventDefault()
      return
    }
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Seo
        title="Contact Ken and Johns Quality Auto Service | Boise, ID"
        description="Call (208) 375-0431 or send a message. 5417 Bond St, Boise, ID 83706. Open Mon to Sat."
        path="/contact"
      />

      <section className="section-py" style={{ background: 'hsl(var(--iron))' }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-16">
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-3">Contact</p>
          <h1 className="h-display text-4xl md:text-5xl text-smoke mb-12">
            TALK TO THE SHOP
          </h1>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Phone size={20} className="text-brass shrink-0 mt-1" />
                <div>
                  <p className="text-smoke font-medium">Phone</p>
                  <a
                    href={site.business.phoneHref}
                    className="text-brass hover:underline"
                  >
                    {site.business.phone}
                  </a>
                  <p className="text-smoke/45 text-xs mt-1">Fastest way to reach us.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-brass shrink-0 mt-1" />
                <div>
                  <p className="text-smoke font-medium">Address</p>
                  <p className="text-smoke/65 text-sm">{site.business.address.street}</p>
                  <p className="text-smoke/65 text-sm">
                    {site.business.address.city}, {site.business.address.state} {site.business.address.zip}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={20} className="text-brass shrink-0 mt-1" />
                <div>
                  <p className="text-smoke font-medium">Hours</p>
                  <div className="text-smoke/65 text-sm space-y-1 mt-1">
                    <p>{site.business.hours.weekday}</p>
                    <p>{site.business.hours.saturday}</p>
                    <p>{site.business.hours.sunday}</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="iron-photo overflow-hidden">
                <iframe
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(site.business.address.full)}&output=embed&z=15`}
                  width="100%"
                  height="240"
                  style={{ border: 0, display: 'block' }}
                  title={`Map to ${site.business.name}`}
                />
              </div>
            </div>

            {/* Form */}
            <div className="border border-border p-6 md:p-8" style={{ background: 'hsl(var(--card))' }}>
              {submitted ? (
                <div role="status" aria-live="polite" className="text-center py-12">
                  <p className="h-display text-2xl text-brass mb-3">MESSAGE SENT</p>
                  <p className="text-smoke/60 text-sm">
                    We will get back to you within one business day.
                  </p>
                  <p className="text-smoke/40 text-xs mt-4">
                    Prefer to call?{' '}
                    <a href={site.business.phoneHref} className="text-brass underline">
                      {site.business.phone}
                    </a>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <p className="h-display text-lg text-smoke mb-2">SEND A MESSAGE</p>
                  <p className="text-smoke/45 text-xs mb-4">
                    Describe what your car is doing. We will call with an estimate.
                  </p>

                  {/* Honeypot */}
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="absolute opacity-0 h-0 w-0 overflow-hidden"
                    aria-hidden="true"
                  />

                  <div>
                    <label htmlFor="name" className="block text-xs text-smoke/60 uppercase tracking-wider mb-1">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full bg-transparent border border-border text-smoke px-3 py-2.5 text-sm focus:border-brass outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs text-smoke/60 uppercase tracking-wider mb-1">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      className="w-full bg-transparent border border-border text-smoke px-3 py-2.5 text-sm focus:border-brass outline-none transition-colors"
                      placeholder="(208) 555-0100"
                    />
                  </div>

                  <div>
                    <label htmlFor="vehicle" className="block text-xs text-smoke/60 uppercase tracking-wider mb-1">
                      Vehicle (year, make, model)
                    </label>
                    <input
                      id="vehicle"
                      name="vehicle"
                      type="text"
                      className="w-full bg-transparent border border-border text-smoke px-3 py-2.5 text-sm focus:border-brass outline-none transition-colors"
                      placeholder="2019 Toyota Tacoma"
                    />
                  </div>

                  <div>
                    <label htmlFor="issue" className="block text-xs text-smoke/60 uppercase tracking-wider mb-1">
                      What is the car doing?
                    </label>
                    <textarea
                      id="issue"
                      name="issue"
                      rows={4}
                      required
                      className="w-full bg-transparent border border-border text-smoke px-3 py-2.5 text-sm focus:border-brass outline-none transition-colors resize-y"
                      placeholder="Describe the problem or the service you need."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brass text-iron py-3 text-sm font-semibold uppercase tracking-wider hover:brightness-110 transition-all"
                  >
                    Send My Request
                  </button>

                  <p className="text-smoke/30 text-xs text-center mt-2">
                    Prefer to call?{' '}
                    <a href={site.business.phoneHref} className="text-brass underline">
                      {site.business.phone}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
