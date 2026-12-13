/**
 * Per-page social previews. Link-preview bots (X, LinkedIn, iMessage, Slack...) don't run JavaScript,
 * so the SPA's client-side <Meta> never reaches them. This Worker runs only on page routes
 * (see run_worker_first in wrangler.jsonc), takes index.html from static assets and rewrites the
 * title, description, canonical and Open Graph / X tags for the requested page before sending it.
 * Blog posts are looked up in Ghost (public Content API) so each post previews with its own title and image.
 */

import { TARGETS } from '../src/links.ts'

const SITE = 'https://openstrap.org'
const SUFFIX = ' · OpenStrap'

const PAGES = {
  '/': null, // index.html already carries the home tags
  '/devices': {
    title: 'Devices',
    description: 'Fitness bands, chest straps and scales that work with OpenStrap today, what is in development, and what to know before you pair.',
    image: 'devices', alt: 'A smart ring and two woven bands at dusk, with the words: Works with what you already wear.',
  },
  '/science': {
    title: 'Science',
    description: 'The published, cited methods behind every OpenStrap metric, and how the app shows its confidence.',
    image: 'science', alt: 'A wearable sensor glowing green, with the words: Published methods. Honest numbers.',
  },
  '/privacy': {
    title: 'Privacy',
    description: 'OpenStrap analyses your health data on your phone. Every feature that uses the network, what it sends and how to turn it off.',
    image: 'privacy', alt: 'A woman on a rooftop at dusk, with the words: Your health data stays on your phone.',
  },
  '/download': {
    title: 'Download',
    description: 'Get OpenStrap free on iPhone through TestFlight or on Android as an APK.',
    image: 'download', alt: 'Hands holding a phone beside a wrist band, with the words: Free on iPhone and Android.',
  },
  '/community': {
    title: 'Community',
    description: 'OpenStrap is built in public on GitHub. See the contributors, the code, and how to get involved.',
    image: 'community', alt: 'Runners laughing after a run at dusk, with the words: Built in public, on GitHub.',
  },
  '/faq': {
    title: 'FAQ',
    description: 'Answers about OpenStrap: price, accounts, supported devices, data, accuracy and getting involved.',
    image: 'faq', alt: 'A hand holding a phone beside a wrist band at dusk, with the words: Questions, answered plainly.',
  },
  '/blog': {
    title: 'Blog',
    description: 'News, research and release notes from the people building OpenStrap.',
    image: 'blog', alt: 'A notebook, a pen and a wrist band on a desk at dusk, with the words: News, research and release notes.',
  },
}

const card = (name) => ({ url: `${SITE}/og/${name}.jpg`, width: '1200', height: '630', type: 'image/jpeg' })
// the fallback everywhere is the home card (the runner), never a generic one
const HOME_CARD = { url: `${SITE}/og-image.jpg`, width: '1200', height: '630', type: 'image/jpeg' }

async function blogPost(slug, env, ctx) {
  if (!env.GHOST_URL || !env.GHOST_CONTENT_KEY) return null
  const api = `${env.GHOST_URL}/ghost/api/content/posts/slug/${encodeURIComponent(slug)}/` +
    `?key=${env.GHOST_CONTENT_KEY}&fields=title,custom_excerpt,excerpt,feature_image,feature_image_alt`
  try {
    // cached at the edge for 5 minutes so bots don't hit Ghost on every request
    const res = await fetch(api, { cf: { cacheTtl: 300, cacheEverything: true } })
    if (!res.ok) return null
    const post = (await res.json()).posts?.[0]
    if (!post) return null
    const img = post.feature_image?.includes('/content/images/')
      ? post.feature_image.replace('/content/images/', '/content/images/size/w1200/')
      : post.feature_image
    return {
      title: post.title,
      description: (post.custom_excerpt || post.excerpt || '').slice(0, 200),
      image: img ? { url: img } : HOME_CARD,
      alt: post.feature_image_alt || post.title,
      type: 'article',
    }
  } catch {
    return null
  }
}

class SetAttr {
  constructor(attr, value) { this.attr = attr; this.value = value }
  element(el) { el.setAttribute(this.attr, this.value) }
}
class SetText {
  constructor(value) { this.value = value }
  element(el) { el.setInnerContent(this.value) }
}
class Remove {
  element(el) { el.remove() }
}

// One row per outbound click (/go/<name>) and per campaign landing (any page opened with ?utm_source=...).
// Columns: kind, label (link name or page path), referring page, utm_source, utm_medium, utm_campaign, country, bot.
function track(env, ctx, request, kind, label) {
  try {
    const u = new URL(request.url)
    const q = u.searchParams
    let ref = ''
    try {
      const r = new URL(request.headers.get('referer') || '')
      ref = r.host === u.host ? r.pathname : r.host
    } catch {}
    const bot = /bot|crawl|spider|preview|facebookexternalhit|slurp/i.test(request.headers.get('user-agent') || '') ? 1 : 0
    record(env, ctx, [kind, label, ref, q.get('utm_source') || '', q.get('utm_medium') || '', q.get('utm_campaign') || '', request.cf?.country || '', bot])
  } catch {}
}

// Where rows go is decided by the binding in wrangler.jsonc, so changing sink needs no code change:
//   EVENTS_DB -> D1 table `events` (permanent, free tier, query with SQL)
//   EVENTS    -> Workers Analytics Engine dataset (same columns as blob1..blob7 + double1 = bot)
function record(env, ctx, row) {
  if (env.EVENTS_DB) {
    ctx.waitUntil(
      env.EVENTS_DB.prepare(
        'INSERT INTO events (ts, kind, label, ref, utm_source, utm_medium, utm_campaign, country, bot) VALUES (?,?,?,?,?,?,?,?,?)',
      ).bind(Date.now(), ...row).run().catch(() => {}),
    )
  } else if (env.EVENTS) {
    env.EVENTS.writeDataPoint({ indexes: [row[0]], blobs: row.slice(0, 7), doubles: [row[7]] })
  }
}

// Static sitemap plus every published Ghost post, so new posts reach Google without a rebuild.
// If Ghost is unreachable the static file is served unchanged.
async function sitemap(request, env) {
  const base = await env.ASSETS.fetch(request)
  if (!base.ok || !env.GHOST_URL || !env.GHOST_CONTENT_KEY) return base
  try {
    const res = await fetch(
      `${env.GHOST_URL}/ghost/api/content/posts/?key=${env.GHOST_CONTENT_KEY}&fields=slug,updated_at&limit=all`,
      { cf: { cacheTtl: 300, cacheEverything: true } },
    )
    if (!res.ok) return base
    const urls = (await res.json()).posts.map((p) =>
      `  <url><loc>${SITE}/blog/${encodeURIComponent(p.slug)}</loc><lastmod>${p.updated_at.slice(0, 10)}</lastmod></url>\n`).join('')
    const xml = (await base.text()).replace('</urlset>', `${urls}</urlset>`)
    return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' } })
  } catch {
    return base
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    const path = url.pathname.replace(/\/+$/, '') || '/'
    if (path === '/sitemap.xml') return sitemap(request, env)

    const go = path.match(/^\/go\/([a-z]+)$/)
    if (go) {
      const target = TARGETS[go[1]]
      if (!target) return new Response('Not found', { status: 404 })
      track(env, ctx, request, 'click', go[1])
      return new Response(null, { status: 302, headers: { location: target, 'cache-control': 'no-store' } })
    }
    const page = await env.ASSETS.fetch(request)
    if (request.method !== 'GET' || !(page.headers.get('content-type') || '').includes('text/html')) return page

    if (url.searchParams.has('utm_source')) track(env, ctx, request, 'landing', path)

    let meta = PAGES[path]
    if (meta === null) return page
    if (meta) {
      meta = { ...meta, image: card(meta.image), type: 'website' }
    } else if (path.startsWith('/blog/')) {
      meta = await blogPost(path.slice(6), env, ctx)
    }
    if (!meta) return page // unknown route: keep the home defaults

    const full = meta.title + SUFFIX
    const canonical = SITE + path
    const img = meta.image
    const rw = new HTMLRewriter()
      .on('title', new SetText(full))
      .on('meta[name="description"]', new SetAttr('content', meta.description))
      .on('link[rel="canonical"]', new SetAttr('href', canonical))
      .on('meta[property="og:type"]', new SetAttr('content', meta.type))
      .on('meta[property="og:url"]', new SetAttr('content', canonical))
      .on('meta[property="og:title"]', new SetAttr('content', full))
      .on('meta[property="og:description"]', new SetAttr('content', meta.description))
      .on('meta[property="og:image"]', new SetAttr('content', img.url))
      .on('meta[property="og:image:alt"]', new SetAttr('content', meta.alt))
      .on('meta[name="twitter:title"]', new SetAttr('content', full))
      .on('meta[name="twitter:description"]', new SetAttr('content', meta.description))
      .on('meta[name="twitter:image"]', new SetAttr('content', img.url))
      .on('meta[name="twitter:image:alt"]', new SetAttr('content', meta.alt))
    // our cards are 1200x630 JPEGs; a Ghost image's size is unknown, so drop the size hints for those
    if (img.width) {
      rw.on('meta[property="og:image:width"]', new SetAttr('content', img.width))
        .on('meta[property="og:image:height"]', new SetAttr('content', img.height))
        .on('meta[property="og:image:type"]', new SetAttr('content', img.type))
    } else {
      for (const k of ['width', 'height', 'type']) rw.on(`meta[property="og:image:${k}"]`, new Remove())
    }
    return rw.transform(page)
  },
}
