import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Meta from '../Meta'
import PageHead from '../PageHead'
import headBlog from '../assets/header-blog.webp'
import Arrow from '../Arrow'
import { listPosts, listTags, sized, srcSet, summary, type Pagination, type Post, type Tag } from '../ghost'
import { CardSkeleton, PostCard, PostMeta } from '../blog/parts'
import { Reveal } from '../ui'
import '../blog/Blog.css'

type State = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; posts: Post[]; pagination: Pagination }

export default function BlogPage() {
  const [tag, setTag] = useState<string | undefined>()
  const [tags, setTags] = useState<Tag[]>([])
  const [attempt, setAttempt] = useState(0)
  const [loadingMore, setLoadingMore] = useState(false)
  // results remember which filter (and retry) they belong to; anything else counts as loading
  const key = `${tag ?? ''}|${attempt}`
  const [result, setResult] = useState<{ key: string; state: State }>()
  const state: State = result?.key === key ? result.state : { status: 'loading' }
  const setState = (s: State) => setResult({ key, state: s })
  const load = () => setAttempt((n) => n + 1)

  useEffect(() => {
    let live = true
    listPosts({ tag, limit: 13 })
      .then(({ posts, pagination }) => live && setResult({ key, state: { status: 'ready', posts, pagination } }))
      .catch((e: Error) => live && setResult({ key, state: { status: 'error', message: e.message } }))
    return () => {
      live = false
    }
  }, [key, tag])
  useEffect(() => {
    listTags().then(setTags).catch(() => setTags([]))
  }, [])

  const loadMore = async () => {
    if (state.status !== 'ready' || !state.pagination.next) return
    setLoadingMore(true)
    try {
      const more = await listPosts({ tag, limit: 12, page: state.pagination.next })
      setState({ status: 'ready', posts: [...state.posts, ...more.posts], pagination: more.pagination })
    } finally {
      setLoadingMore(false)
    }
  }

  // The post marked Featured in Ghost leads (newest as fallback), unfiltered view only. Filtered views are a plain grid.
  const posts = state.status === 'ready' ? state.posts : []
  const lead = !tag ? (posts.find((p) => p.featured) ?? posts[0]) : undefined
  const rest = lead ? posts.filter((p) => p.id !== lead.id) : posts

  return (
    <>
      <Meta title="Blog" description="News, research and release notes from the people building OpenStrap." />
      <PageHead photo={headBlog} label="Blog" title="News, research and release notes." intro="From the people building OpenStrap, in the open." />

      <section className="sec blog" aria-label="Posts">
        <div className="wrap">
          {tags.length > 1 && (
            <div className="chips" role="group" aria-label="Filter by topic">
              <button type="button" className="chip" aria-pressed={!tag} onClick={() => setTag(undefined)}>
                All
              </button>
              {tags.slice(0, 8).map((t) => (
                <button key={t.id} type="button" className="chip" aria-pressed={tag === t.slug} onClick={() => setTag(t.slug)}>
                  {t.name}
                </button>
              ))}
            </div>
          )}

          {state.status === 'error' && (
            <div className="blog-state" role="alert">
              <h2>We couldn’t load the posts.</h2>
              <p>{state.message}</p>
              <button type="button" className="btn" onClick={load}>
                Try again
              </button>
            </div>
          )}

          {state.status === 'ready' && posts.length === 0 && (
            <div className="blog-state">
              <h2>No posts here yet.</h2>
              <p>{tag ? 'Nothing under this topic so far.' : 'The first post is on its way.'}</p>
            </div>
          )}

          {state.status === 'loading' && (
            <>
              <div className="lead lead--skeleton" aria-hidden="true">
                <div className="lead__media" />
                <div className="lead__text">
                  <span className="sk sk--sm" />
                  <span className="sk sk--xl" />
                  <span className="sk sk--md" />
                </div>
              </div>
              <ul className="post-grid" aria-busy="true" aria-label="Loading posts">
                {[0, 1, 2].map((i) => (
                  <CardSkeleton key={i} />
                ))}
              </ul>
            </>
          )}

          {lead && (
            <Reveal className="lead">
              <Link to={`/blog/${lead.slug}`} viewTransition className="lead__link">
                <div className="lead__media">
                  {lead.feature_image && (
                    <img
                      src={sized(lead.feature_image, 1600)}
                      srcSet={srcSet(lead.feature_image)}
                      sizes="(max-width: 900px) 92vw, 60vw"
                      alt={lead.feature_image_alt ?? ''}
                    />
                  )}
                </div>
                <div className="lead__text">
                  <p className="lead__eyebrow">{lead.featured ? 'Featured' : 'Latest'}</p>
                  <h2 className="lead__title">{lead.title}</h2>
                  <p className="lead__excerpt">{summary(lead)}</p>
                  <PostMeta post={lead} />
                  <span className="lead__read">
                    Read the post
                    <Arrow />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {rest.length > 0 && (
            <ul className="post-grid">
              {rest.map((p, i) => (
                <PostCard key={p.id} post={p} delay={(i % 3) * 0.06} />
              ))}
            </ul>
          )}

          {state.status === 'ready' && state.pagination.next && (
            <div className="btn-row">
              <button type="button" className="btn btn--ghost" onClick={loadMore} disabled={loadingMore}>
                {loadingMore ? 'Loading…' : 'Load more posts'}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
