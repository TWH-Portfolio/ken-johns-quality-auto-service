import { useEffect } from 'react'

interface Props {
  title: string
  description: string
  path?: string
  noindex?: boolean
}

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (el) el.setAttribute(attr, value)
}

/**
 * Direct-DOM SEO manager. Titles and meta tags are set with a plain
 * effect against the tags that already exist in index.html.
 */
export default function Seo({ title, description, path = '/', noindex = false }: Props) {
  useEffect(() => {
    const canonical = `https://ken-johns-quality-auto-service-demo.thewateringhole-team.workers.dev${path}`

    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', canonical)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)

    const link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (link) link.href = canonical

    let robots = document.head.querySelector('meta[name="robots"]') as HTMLMetaElement | null
    if (noindex) {
      if (!robots) {
        robots = document.createElement('meta')
        robots.name = 'robots'
        document.head.appendChild(robots)
      }
      robots.content = 'noindex, nofollow'
    } else if (robots) {
      robots.remove()
    }
  }, [title, description, path, noindex])

  return null
}
