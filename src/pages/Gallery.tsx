import Seo from '../components/Seo'
import site from '../content/site.json'

export default function Gallery() {
  return (
    <>
      <Seo
        title="Gallery | Ken and Johns Quality Auto Service, Boise"
        description="Brake work, suspension, engine diagnostics. See the kind of work that comes through the bay at Ken and Johns on Bond St."
        path="/gallery"
      />

      {/* Hero */}
      <section className="section-py" style={{ background: 'hsl(var(--iron))' }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-16">
          <p className="text-xs uppercase tracking-[0.2em] text-brass mb-3">Gallery</p>
          <h1 className="h-display text-4xl md:text-5xl text-smoke mb-3">
            WORK FROM THE BAY
          </h1>
          <p className="text-smoke/50 max-w-lg mb-12">
            Brakes, suspension, undercarriage. The kind of jobs that roll through every week.
          </p>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {site.gallery.map((item) => (
              <figure key={item.id} className="gallery-card iron-photo overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                  width={600}
                  height={450}
                />
                <figcaption className="p-4" style={{ background: 'hsl(var(--card))' }}>
                  <p className="text-smoke text-sm font-medium">{item.title}</p>
                  <p className="text-smoke/45 text-xs mt-1 leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-8 text-center text-smoke/35 text-xs">
            Photos represent the types of work we perform. Owner photos coming soon.
          </p>
        </div>
      </section>
    </>
  )
}
