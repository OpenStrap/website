import { Link } from 'react-router'
import { postDate, primaryTag, sized, srcSet, summary, type Post } from '../ghost'
import { Reveal } from '../ui'

/** Tag, date and reading time, in one quiet line. */
export function PostMeta({ post, tag = true }: { post: Post; tag?: boolean }) {
  return (
    <p className="post-meta">
      {tag && primaryTag(post) && <span className="post-meta__tag">{primaryTag(post)?.name}</span>}
      <time dateTime={post.published_at}>{postDate(post.published_at)}</time>
      <span>{post.reading_time} min read</span>
    </p>
  )
}

export function PostCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  return (
    <Reveal as="li" className="post-card" delay={delay}>
      <Link to={`/blog/${post.slug}`} viewTransition className="post-card__link">
        <div className="post-card__media">
          {post.feature_image && (
            <img
              src={sized(post.feature_image, 1000)}
              srcSet={srcSet(post.feature_image, [600, 1000])}
              sizes="(max-width: 760px) 90vw, 400px"
              alt={post.feature_image_alt ?? ''}
              loading="lazy"
            />
          )}
        </div>
        <div className="post-card__text">
          <PostMeta post={post} />
          <h3 className="post-card__title">{post.title}</h3>
          <p className="post-card__excerpt">{summary(post)}</p>
        </div>
      </Link>
    </Reveal>
  )
}

export function CardSkeleton() {
  return (
    <li className="post-card post-card--skeleton" aria-hidden="true">
      <div className="post-card__media" />
      <div className="post-card__text">
        <span className="sk sk--sm" />
        <span className="sk sk--lg" />
        <span className="sk sk--md" />
      </div>
    </li>
  )
}
