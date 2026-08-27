import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import site from '../content/site.json'

export default function Legal() {
  return (
    <>
      <Seo
        title="Privacy and Terms | Ken and Johns Quality Auto Service"
        description="Privacy policy and terms of use for Ken and Johns Quality Auto Service website."
        path="/legal"
        noindex
      />

      <div className="min-h-screen pt-12" style={{ background: 'hsl(var(--iron))' }}>
        <div className="max-w-3xl mx-auto px-5 md:px-8 py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-brass text-sm mb-8 hover:underline"
          >
            &larr; Back to Home
          </Link>

          <h1 className="h-display text-3xl text-smoke mb-12">PRIVACY & TERMS</h1>

          <div className="space-y-12 text-smoke/65 text-sm leading-relaxed">
            <section>
              <h2 className="h-display text-lg text-smoke mb-4">PRIVACY POLICY</h2>
              <p>
                {site.business.name} respects your privacy. This website collects only the
                information you voluntarily provide through our contact form: your name,
                phone number, vehicle information, and message. We use this information solely
                to respond to your inquiry.
              </p>
              <p className="mt-3">
                We do not sell, rent, or share your personal information with third parties.
                Anonymized analytics data may be collected via Google Analytics to understand
                site traffic. You can opt out of analytics via the cookie consent banner.
              </p>
            </section>

            <section>
              <h2 className="h-display text-lg text-smoke mb-4">TERMS OF USE</h2>
              <p>
                This website is a concept preview created by The Watering Hole. It is not
                the official website of {site.business.name} and is not affiliated with or
                endorsed by them. All information presented is for demonstration purposes.
              </p>
              <p className="mt-3">
                The content on this site is provided as-is. Pricing, availability, and services
                should be confirmed directly with {site.business.name} by calling{' '}
                <a href={site.business.phoneHref} className="text-brass underline">
                  {site.business.phone}
                </a>.
              </p>
            </section>

            <section>
              <h2 className="h-display text-lg text-smoke mb-4">COOKIES</h2>
              <p>
                This site uses essential cookies for basic functionality and optional
                analytics cookies (Google Analytics) that are only activated with your consent.
                You can manage your preferences via the cookie consent banner.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}
