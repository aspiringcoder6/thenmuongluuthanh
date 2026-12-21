import { useState } from 'react'
import pressGroups from '../content/pressCoverage.json'

const thumbnailAssets = import.meta.glob([
  '../assets/press-thumbnails/*.webp',
  '../assets/then-photos/*.webp',
], { eager: true, query: '?url', import: 'default' })

const filters = [
  { id: 'all', title: 'Tất cả', count: pressGroups.reduce((total, group) => total + group.articles.length, 0) },
  ...pressGroups.map(({ id, title, articles }) => ({ id, title, count: articles.length })),
]

function PressCard({ article }) {
  const { title, outlet, url, kind, thumbnail } = article
  const facebook = kind === 'facebook'
  const thumbnailSrc = thumbnail && thumbnailAssets[`../assets/${thumbnail.file}`]

  return (
    <a
      className="card press-card"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} — ${outlet}${facebook ? ', bài đăng Facebook' : ''}${thumbnail?.illustrative ? ', ảnh minh họa' : ''}, mở trong tab mới`}
    >
      {thumbnailSrc && (
        <div className="press-thumbnail">
          <img
            src={thumbnailSrc}
            alt=""
            width={thumbnail.width}
            height={thumbnail.height}
            loading="lazy"
            decoding="async"
            style={thumbnail.position ? { objectPosition: thumbnail.position } : undefined}
          />
          {thumbnail.illustrative && <span className="press-thumbnail-note">Ảnh minh họa</span>}
        </div>
      )}
      <div className="press-card-content">
        <div className="press-card-top">
          <span className="press-source">{outlet}</span>
          <span className="press-arrow" aria-hidden="true">↗</span>
        </div>
        <h5>{title}</h5>
        {facebook && <span className="press-platform muted">Bài đăng Facebook</span>}
      </div>
    </a>
  )
}

export default function PressCoverage() {
  const [activeGroup, setActiveGroup] = useState('all')
  const visibleGroups = activeGroup === 'all' ? pressGroups : pressGroups.filter(({ id }) => id === activeGroup)

  return (
    <section id="bao-chi" className="cluster press-coverage" aria-labelledby="bao-chi-title" tabIndex={-1}>
      <h3 id="bao-chi-title">Báo chí nói về Then Mạch Lưu Thanh</h3>
      <div className="press-filters" role="group" aria-label="Lọc bài viết theo giai đoạn">
        {filters.map(({ id, title, count }) => (
          <button
            key={id}
            className="button button--secondary press-filter"
            type="button"
            aria-pressed={activeGroup === id}
            aria-controls="bao-chi-danh-sach"
            onClick={() => setActiveGroup(id)}
          >
            {title}<span className="press-filter-count">{count}</span>
          </button>
        ))}
      </div>
      <div className="press-groups" id="bao-chi-danh-sach">
        {visibleGroups.map(({ id, title, articles }) => (
          <div className="press-group" key={id}>
            <h4 className="press-group-title">{title}</h4>
            <ul className="tile-grid press-grid">
              {articles.map((article) => (
                <li key={article.url}><PressCard article={article} /></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
