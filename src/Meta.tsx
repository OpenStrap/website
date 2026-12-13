import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** The live site. Used for canonical and share URLs; change it here if the domain changes (also index.html, robots.txt, sitemap.xml). */
export const SITE_URL = 'https://openstrap.org'
const SITE = 'OpenStrap'
const DEFAULT_TITLE = 'OpenStrap: you bought it, you should own it'

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.content = value
}

/**
 * Per-page title, description, canonical URL and share text.
 * index.html holds the home page defaults, which is what link-preview bots see (they don't run JS).
 */
export default function Meta({ title, description }: { title?: string; description: string }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE}` : DEFAULT_TITLE
    const url = SITE_URL + (pathname === '/' ? '/' : pathname.replace(/\/$/, ''))
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url
  }, [title, description, pathname])
  return null
}
