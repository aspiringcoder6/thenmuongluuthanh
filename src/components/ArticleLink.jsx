import { Link } from 'react-router-dom'
import { articleHref, getArticle } from '../content/articles.js'

export default function ArticleLink({ slug, anchor, children, className = 'article-link', ariaLabel }) {
  const article = getArticle(slug)
  const heading = article.headings.find((item) => item.id === anchor)

  return (
    <Link
      className={className}
      to={articleHref(slug, anchor)}
      aria-label={ariaLabel ?? (children ? undefined : `Đọc bài: ${heading?.title ?? article.title}`)}
    >
      {children ?? <>Đọc bài viết <span aria-hidden="true">→</span></>}
    </Link>
  )
}

export function ArticleTitleLink({ slug, anchor, children }) {
  return (
    <ArticleLink slug={slug} anchor={anchor} className="article-title-link">
      {children ?? getArticle(slug).title}
    </ArticleLink>
  )
}
