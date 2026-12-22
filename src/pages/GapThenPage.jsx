import ArticleLink, { ArticleTitleLink } from '../components/ArticleLink.jsx'
import ArticleTeaser from '../components/ArticleTeaser.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { JourneyLinks, PageHeading, Section } from '../components/Wireframe.jsx'
import { artwork } from '../artwork.js'
import { getArticle } from '../content/articles.js'
import { nghePhotos } from '../thenPhotos.js'

const sections = [
  { id: 'thay-then', title: 'Thầy Then', number: '01' },
  { id: 'nghe-nhan-lam-dan', title: 'Nghệ nhân làm đàn', number: '02' },
]

const practitioner = getArticle('nguoi-giu-lua-cho-tung-nhip-then')
const craftsman = getArticle('phia-sau-tieng-dan-tinh')

const milestones = [
  { label: 'Kỹ thuật biểu diễn', anchor: 'ky-thuat' },
  { label: 'Vốn sống và văn hóa', anchor: 'von-song' },
  { label: 'Trao truyền di sản', anchor: 'trao-truyen' },
]

const steps = [
  { label: 'Chọn vật liệu', anchor: 'bau-dan', photo: nghePhotos.story[0] },
  { label: 'Làm bầu đàn', anchor: 'bau-dan', photo: nghePhotos.lute[0] },
  { label: 'Lắp cần và dây', anchor: 'can-dan', photo: craftsman.photos[1] },
  { label: 'Chỉnh âm', anchor: 'chi-tiet', photo: nghePhotos.lute[3] },
]

export default function GapThenPage() {
  return (
    <>
      <PageHeading title="Gặp Then" titleLines={['Gặp', 'Then']} description="Gặp người thực hành Then và nghệ nhân làm đàn tính." illustration={artwork.tay} sections={sections} />

      <Section {...sections[0]}>
        <article className="card card--padded feature-card">
          <PhotoGallery photos={practitioner.photos} label="Ảnh người thực hành Then" className="article-feature-image" previewCount={1} articleSlug={practitioner.slug} />
          <div className="featured-article-copy">
            <h3><ArticleTitleLink slug={practitioner.slug} /></h3>
            <p className="muted">{practitioner.summary}</p>
            <ArticleLink slug={practitioner.slug} className="button">Đọc câu chuyện →</ArticleLink>
          </div>
        </article>
        <div className="cluster">
          <h3>Đường vào nghề</h3>
          <ol className="timeline">
            {milestones.map(({ label, anchor }, index) => (
              <li key={anchor}>
                <ArticleLink slug={practitioner.slug} anchor={anchor} className="timeline-button">
                  <span aria-hidden="true">{index + 1}</span><span>{label}</span>
                </ArticleLink>
              </li>
            ))}
          </ol>
        </div>
        <ArticleTeaser slug="nguoi-giu-hon-then" />
      </Section>

      <Section {...sections[1]} tone="blue">
        <article className="card card--padded feature-card feature-card--reverse">
          <div className="featured-article-copy">
            <h3><ArticleTitleLink slug={craftsman.slug} /></h3>
            <p className="muted">{craftsman.summary}</p>
            <ArticleLink slug={craftsman.slug} className="button button--secondary">Đọc bài viết →</ArticleLink>
          </div>
          <PhotoGallery photos={[craftsman.photos[1]]} label="Ảnh nghề làm đàn tính" className="article-feature-image" articleSlug={craftsman.slug} />
        </article>
        <div className="cluster">
          <h3>Quy trình chế tác đàn tính</h3>
          <ol className="tile-grid tile-grid--four process-list">
            {steps.map(({ label, anchor, photo }, index) => (
              <li className="card process-card" key={label}>
                <PhotoGallery photos={[photo]} label={`Ảnh minh họa ${label}`} className="photo-gallery--card" articleSlug={craftsman.slug} articleAnchor={anchor} />
                <ArticleLink slug={craftsman.slug} anchor={anchor} className="process-step">
                  <small>Bước {String(index + 1).padStart(2, '0')}</small>
                  <strong>{label} →</strong>
                </ArticleLink>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <JourneyLinks items={[
        { to: '/nghe-then', label: '← Nghe Then' },
        { to: '/cung-then-luu-thanh', label: 'Cùng Then Lưu Thanh →' },
      ]} />
    </>
  )
}
