/*
 * Ghost Content API client (read-only). No SDK: plain fetch against /ghost/api/content/.
 * The Content API key is public by design (Ghost docs) and only reads published content.
 *
 * Configure in .env.local:
 *   VITE_GHOST_URL=https://your-site.ghost.io
 *   VITE_GHOST_CONTENT_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxx
 *
 * Until those are set, `npm run dev` quietly reads Ghost's public demo site so the layout can be
 * checked against real post data. Production builds never fall back to the demo.
 */

const DEMO = { url: 'https://demo.ghost.io', key: '22444f78447824223cefc48062' }
const envUrl = import.meta.env.VITE_GHOST_URL as string | undefined
const envKey = import.meta.env.VITE_GHOST_CONTENT_KEY as string | undefined

export const ghostConfigured = Boolean(envUrl && envKey)
/** True only in dev with no keys set: reads Ghost's demo site. */
export const usingDemo = !ghostConfigured && import.meta.env.DEV

const BASE = (envUrl ?? (usingDemo ? DEMO.url : '')).replace(/\/$/, '')
const KEY = envKey ?? (usingDemo ? DEMO.key : '')

export type Tag = { id: string; name: string; slug: string; count?: { posts: number } }
export type Author = { id: string; name: string; slug: string; profile_image: string | null }
export type Post = {
  id: string
  title: string
  slug: string
  html?: string
  excerpt: string
  custom_excerpt: string | null
  feature_image: string | null
  feature_image_alt: string | null
  feature_image_caption: string | null
  published_at: string
  reading_time: number
  featured: boolean
  primary_tag: Tag | null
  tags: Tag[]
  primary_author: Author | null
}
export type Pagination = { page: number; pages: number; total: number; next: number | null }

async function get<T>(path: string, params: Record<string, string>): Promise<T> {
  if (!BASE || !KEY) throw new Error('The blog is not connected yet.')
  const qs = new URLSearchParams({ key: KEY, ...params })
  const res = await fetch(`${BASE}/ghost/api/content/${path}?${qs}`, { headers: { 'Accept-Version': 'v5.0' } })
  if (!res.ok) throw new Error(res.status === 404 ? 'Not found' : `Ghost returned ${res.status}`)
  return res.json() as Promise<T>
}

const LIST_FIELDS =
  'id,title,slug,excerpt,custom_excerpt,feature_image,feature_image_alt,published_at,reading_time,featured'

export async function listPosts({ page = 1, limit = 12, tag }: { page?: number; limit?: number; tag?: string }) {
  const params: Record<string, string> = {
    page: String(page),
    limit: String(limit),
    include: 'tags,authors',
    fields: LIST_FIELDS,
    order: 'published_at desc',
  }
  if (tag) params.filter = `tag:${tag}`
  const data = await get<{ posts: Post[]; meta: { pagination: Pagination } }>('posts/', params)
  return { posts: data.posts, pagination: data.meta.pagination }
}

export async function getPost(slug: string) {
  const data = await get<{ posts: Post[] }>(`posts/slug/${encodeURIComponent(slug)}/`, {
    include: 'tags,authors',
    formats: 'html',
  })
  return data.posts[0]
}

/** Up to `limit` other posts, preferring the same primary tag. */
export async function relatedPosts(post: Post, limit = 3) {
  const params: Record<string, string> = {
    limit: String(limit),
    include: 'tags,authors',
    fields: LIST_FIELDS,
    filter: primaryTag(post) ? `tag:${primaryTag(post)?.slug}+id:-${post.id}` : `id:-${post.id}`,
  }
  let { posts } = await get<{ posts: Post[] }>('posts/', params)
  if (posts.length < limit) {
    const more = await get<{ posts: Post[] }>('posts/', { ...params, filter: `id:-${post.id}`, limit: String(limit + 3) })
    const seen = new Set(posts.map((p) => p.id))
    posts = [...posts, ...more.posts.filter((p) => !seen.has(p.id))].slice(0, limit)
  }
  return posts
}

/** Public tags that have at least one post, most used first. */
export async function listTags() {
  const data = await get<{ tags: Tag[] }>('tags/', {
    limit: 'all',
    include: 'count.posts',
    filter: 'visibility:public',
  })
  return data.tags.filter((t) => (t.count?.posts ?? 0) > 0).sort((a, b) => (b.count?.posts ?? 0) - (a.count?.posts ?? 0))
}

/** Ghost-hosted images can be resized on the fly: /content/images/size/w{n}/... */
export function sized(url: string | null, width: number) {
  if (!url) return undefined
  return url.includes('/content/images/') && !url.includes('/size/')
    ? url.replace('/content/images/', `/content/images/size/w${width}/`)
    : url
}

export function srcSet(url: string | null, widths = [600, 1000, 1600, 2000]) {
  if (!url?.includes('/content/images/')) return undefined
  return widths.map((w) => `${sized(url, w)} ${w}w`).join(', ')
}

export const postDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso))

export const summary = (p: Post) => p.custom_excerpt || p.excerpt

/** Ghost's primary tag is the first public tag; list queries with `fields` don't return primary_tag itself. */
export const primaryTag = (p: Post) => p.primary_tag ?? p.tags?.find((t) => !t.name.startsWith('#')) ?? null
