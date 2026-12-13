import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { motion } from 'motion/react'
import Meta, { SITE_URL } from '../Meta'
import Nav from '../Nav'
import Arrow from '../Arrow'
import { EASE } from '../links'
import { getPost, postDate, relatedPosts, sized, srcSet, summary, type Post } from '../ghost'
import { PostCard } from '../blog/parts'
import { Head } from '../ui'
import '../blog/Blog.css'

type State = { status: 'loading' } | { status: 'missing' } | { status: 'error'; message: string } | { status: 'ready'; post: Post }

export default function PostPage() {
  const { slug = '' } = useParams()
  // results remember which slug they belong to; anything else counts as loading
  const [result, setResult] = useState<{ slug: string; state: State }>()
  const [more, setMore] = useState<{ slug: string; posts: Post[] }>()

  useEffect(() => {
    let live = true
    const done = (state: State) => live && setResult({ slug, state })
    getPost(slug)
      .then((post) => {
        if (!post) return done({ status: 'missing' })
        done({ status: 'ready', post })
        relatedPosts(post)
          .then((posts) => live && setMore({ slug, posts }))
          .catch(() => {})
      })
      .catch((e: Error) => done(e.message === 'Not found' ? { status: 'missing' } : { status: 'error', message: e.message }))
    return () => {
      live = false
    }
  }, [slug])

  const state: State = result?.slug === slug ? result.state : { status: 'loading' }
  const related = more?.slug === slug ? more.posts : []

  const post = state.status === 'ready' ? state.post : undefined

  return (
    <>
      <Meta
        title={post?.title ?? (state.status === 'missing' ? 'Post not found' : 'Blog')}
        description={post ? summary(post) : 'News, research and release notes from the people building OpenStrap.'}
      />

      <header className="page-head article-head">
        <Nav />
        <motion.div
          className="article-head__text"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        >
          <Link className="article-head__back" to="/blog" viewTransition>
            <span aria-hidden="true">←</span> All posts
          </Link>
          {post ? (
            <>
              {post.primary_tag && <p className="page-head__label">{post.primary_tag.name}</p>}
              <h1 className="article-head__title">{post.title}</h1>
              <div className="byline">
                {post.primary_author?.profile_image && (
                  <img src={sized(post.primary_author.profile_image, 100)} alt="" width="44" height="44" />
                )}
                <div>
                  {post.primary_author && <p className="byline__name">{post.primary_author.name}</p>}
                  <p className="byline__meta">
                    <time dateTime={post.published_at}>{postDate(post.published_at)}</time> · {post.reading_time} min read
                  </p>
                </div>
              </div>
            </>
          ) : state.status === 'loading' ? (
            <div aria-hidden="true">
              <span className="sk sk--night sk--xl" />
              <span className="sk sk--night sk--md" />
            </div>
          ) : (
            <h1 className="article-head__title">{state.status === 'missing' ? 'This post doesn’t exist.' : 'We couldn’t load this post.'}</h1>
          )}
        </motion.div>
      </header>

      {state.status === 'missing' || state.status === 'error' ? (
        <section className="sec">
          <div className="wrap blog-state">
            <p>{state.status === 'error' ? state.message : 'It may have moved or been unpublished.'}</p>
            <Link className="btn" to="/blog" viewTransition>
              Back to the blog
            </Link>
          </div>
        </section>
      ) : (
        <article className="sec article">
          {post?.feature_image && (
            <figure className="article__hero">
              <img
                src={sized(post.feature_image, 2000)}
                srcSet={srcSet(post.feature_image)}
                sizes="(max-width: 1340px) 94vw, 1240px"
                alt={post.feature_image_alt ?? ''}
              />
              {post.feature_image_caption && (
                <figcaption dangerouslySetInnerHTML={{ __html: post.feature_image_caption }} />
              )}
            </figure>
          )}

          {post ? (
            /* Ghost post HTML from our own CMS (trusted source), styled by .prose and the kg-* card rules. */
            <div className="prose" dangerouslySetInnerHTML={{ __html: post.html ?? '' }} />
          ) : (
            <div className="prose" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="sk sk--line" />
              ))}
            </div>
          )}

          {post && (
            <footer className="article__foot">
              {post.tags.length > 0 && (
                <ul className="article__tags" aria-label="Topics">
                  {post.tags.map((t) => (
                    <li key={t.id}>{t.name}</li>
                  ))}
                </ul>
              )}
              <Share post={post} />
            </footer>
          )}
        </article>
      )}

      {related.length > 0 && (
        <section className="sec sec--night" aria-labelledby="more-title">
          <div className="wrap">
            <Head
              id="more-title"
              eyebrow="Keep reading"
              title={
                <>
                  More from <span>the blog.</span>
                </>
              }
            />
            <ul className="post-grid post-grid--night">
              {related.map((p, i) => (
                <PostCard key={p.id} post={p} delay={i * 0.06} />
              ))}
            </ul>
            <div className="btn-row">
              <Link className="btn btn--ghost" to="/blog" viewTransition>
                All posts
                <Arrow />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function Share({ post }: { post: Post }) {
  const [copied, setCopied] = useState(false)
  const url = `${SITE_URL}/blog/${post.slug}`
  const text = encodeURIComponent(post.title)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard blocked; the links still work
    }
  }
  return (
    <div className="share">
      <span className="share__label">Share</span>
      <a href={`https://x.com/intent/post?text=${text}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">
        X
      </a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <button type="button" onClick={copy}>
        <span aria-live="polite">{copied ? 'Copied' : 'Copy link'}</span>
      </button>
    </div>
  )
}
