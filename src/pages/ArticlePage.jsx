import { Fragment, useEffect, useLayoutEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import AmbientBackdrop from '../components/AmbientBackdrop.jsx'
import ArticleLink from '../components/ArticleLink.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { articles, articleTopicHref, getArticle, loadArticleBody } from '../content/articles.js'
import { topicLinks } from '../site.js'

function ArticleRuns({ runs }) {
  return runs.map((run, index) => {
    if (typeof run === 'string') return <Fragment key={index}>{run}</Fragment>

    let content = run.text
    if (run.bold) content = <strong>{content}</strong>
    if (run.italic) content = <em>{content}</em>
    if (run.href) {
      content = run.href.startsWith('/') ? (
        <Link to={run.href}>{content}</Link>
      ) : (
        <a href={run.href} target="_blank" rel="noreferrer">{content}</a>
      )
    }
    return <Fragment key={index}>{content}</Fragment>
  })
}

function ArticleFigure({ block, article }) {
  const photos = block.files.map((file) => article.photos.find((photo) => photo.file === file))

  return (
    <figure className="article-figure">
      <PhotoGallery photos={photos} label={`Ảnh minh họa: ${photos[0].alt}`} className="photo-gallery--article" />
      {block.captions?.length > 0 && (
        <figcaption className="article-caption">
          {block.captions.map((runs, index) => <p key={index}><ArticleRuns runs={runs} /></p>)}
        </figcaption>
      )}
    </figure>
  )
}

function ArticleTable({ rows }) {
  const [headers, ...body] = rows
  return (
    <div className="article-table-scroll" role="region" aria-label="Bảng so sánh" tabIndex={0}>
      <table className="article-table">
        <thead><tr>{headers.map((heading, index) => <th scope="col" key={index}>{heading}</th>)}</tr></thead>
        <tbody>
          {body.map(([label, ...cells], index) => (
            <tr key={index}>
              <th scope="row">{label}</th>
              {cells.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ArticleBlock({ block, article }) {
  switch (block.type) {
    case 'heading': {
      const Heading = block.level === 3 ? 'h3' : 'h2'
      return <Heading id={block.id} tabIndex={-1}>{block.title}</Heading>
    }
    case 'figure':
      return <ArticleFigure block={block} article={article} />
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul'
      return <List className="article-list">{block.items.map((runs, index) => <li key={index}><ArticleRuns runs={runs} /></li>)}</List>
    }
    case 'table':
      return <ArticleTable rows={block.rows} />
    default:
      return <p className={block.type === 'lead' ? 'article-lead' : undefined}><ArticleRuns runs={block.runs} /></p>
  }
}

function ArticleContents({ headings }) {
  return (
    <nav className="article-toc" aria-label="Mục lục bài viết">
      <h2>Mục lục</h2>
      <ul>
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? 'article-toc-subitem' : undefined}>
            <Link to={`#${heading.id}`}>{heading.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function RelatedArticles({ article }) {
  const sameTopic = articles.filter((item) => item.category === article.category && item.slug !== article.slug)
  const related = [...sameTopic.filter((item) => item.section === article.section), ...sameTopic.filter((item) => item.section !== article.section)].slice(0, 2)

  return (
    <nav className="article-related" aria-label="Bài viết liên quan">
      <h2>Đọc tiếp</h2>
      <div className="tile-grid tile-grid--two">
        {related.map((item) => (
          <ArticleLink slug={item.slug} className="article-related-card card" key={item.slug}>
            <img src={item.photos[item.cover].src} alt="" loading="lazy" />
            <div><h3>{item.title}</h3><span>Đọc bài viết <span aria-hidden="true">→</span></span></div>
          </ArticleLink>
        ))}
      </div>
    </nav>
  )
}

function ArticleReader({ article }) {
  const { hash } = useLocation()
  const [body, setBody] = useState(null)
  const [failed, setFailed] = useState(false)
  const category = topicLinks.find((topic) => topic.to === `/${article.category}`)

  useEffect(() => {
    let active = true
    loadArticleBody(article.slug).then((content) => {
      if (active) setBody(content)
    }).catch(() => {
      if (active) setFailed(true)
    })
    return () => { active = false }
  }, [article.slug])

  useLayoutEffect(() => {
    if (!body || !hash) return

    const heading = document.getElementById(hash.slice(1))
    if (heading) {
      heading.focus({ preventScroll: true })
      heading.scrollIntoView({ block: 'start' })
    }
  }, [body, hash])

  return (
    <article className="article-page" aria-labelledby="article-title">
      <AmbientBackdrop subtle />
      <div className="container article-container">
        <nav className="breadcrumbs article-breadcrumbs" aria-label="Đường dẫn bài viết">
          <Link to="/">Trang chủ</Link><span aria-hidden="true">›</span>
          <Link to={articleTopicHref(article)}>{category.label}</Link><span aria-hidden="true">›</span>
          <span aria-current="page">Bài viết</span>
        </nav>
        <header className="article-header">
          <Link to={articleTopicHref(article)} className="article-back">← Quay lại {category.label}</Link>
          <h1 id="article-title">{article.title}</h1>
        </header>
        <div className="article-layout">
          <aside className="article-sidebar"><ArticleContents headings={article.headings} /></aside>
          <div className="article-reading" aria-busy={!body && !failed}>
            {body ? body.map((block, index) => <ArticleBlock key={index} block={block} article={article} />) : (
              failed ? <p role="alert">Chưa thể tải bài viết. Vui lòng tải lại trang.</p> : <p role="status" className="muted">Đang tải bài viết…</p>
            )}
          </div>
        </div>
        {(body || failed) && <RelatedArticles article={article} />}
      </div>
    </article>
  )
}

export default function ArticlePage() {
  const { slug } = useParams()
  const article = getArticle(slug)

  if (!article) {
    return (
      <div className="container not-found">
        <h1>Không tìm thấy bài viết</h1>
        <Link className="button" to="/">Về trang chủ</Link>
      </div>
    )
  }

  return <ArticleReader key={article.slug} article={article} />
}
