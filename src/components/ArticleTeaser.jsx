import { ArticleTitleLink } from './ArticleLink.jsx'
import PhotoGallery from './PhotoGallery.jsx'
import { getArticle } from '../content/articles.js'

export default function ArticleTeaser({ slug }) {
  const article = getArticle(slug)

  return (
    <article className="card article-teaser">
      <PhotoGallery photos={[article.photos[article.cover]]} label={`Ảnh đại diện ${article.title}`} className="photo-gallery--card" articleSlug={slug} />
      <div>
        <h3><ArticleTitleLink slug={slug} /></h3>
        <p className="muted">{article.summary}</p>
      </div>
    </article>
  )
}
