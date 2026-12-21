import { useState } from 'react'
import { artwork, thenSeries } from '../artwork.js'
import ArticleLink, { ArticleTitleLink } from '../components/ArticleLink.jsx'
import ArticleTeaser from '../components/ArticleTeaser.jsx'
import { AudioSlot, DetailButton, JourneyLinks, PageHeading, Section } from '../components/Wireframe.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { nghePhotos } from '../thenPhotos.js'

const costumeCaptions = ['Nữ Tày', 'Nam Tày', 'Nữ Nùng', 'Nam Nùng', 'Nữ Thái', 'Nam và nữ Thái']
const costumes = [0, 2, 4, 1, 3, 5].map((index) => ({ ...nghePhotos.costumes[index], caption: costumeCaptions[index] }))
const [muaChau, muaSluong, dancePoster, ...dancePhotos] = nghePhotos.dance
const dances = [dancePoster, muaChau, muaSluong, ...dancePhotos]

const luteParts = [
  [{ label: 'Cần đàn', photo: nghePhotos.lute[1], anchor: 'can-dan' }, { label: 'Thử âm thanh' }, { label: 'Bầu đàn (quả bầu khô)', photo: nghePhotos.lute[0], anchor: 'bau-vang' }],
  [{ label: 'Chốt đàn / Tai đàn', photo: nghePhotos.lute[2], anchor: 'dau-dan' }, { label: 'Dây đàn (2 dây / 3 dây)', photo: nghePhotos.lute[3], anchor: 'day-dan' }, { label: 'Mặt đàn', photo: nghePhotos.lute[0], anchor: 'bau-vang' }, { label: 'Dây thắt', anchor: 'hoan-thien' }],
]

function ThenSeriesGallery() {
  const photos = thenSeries.map((src, index) => ({ src, alt: index === 0 ? 'Bìa Giải mã câu Then cổ' : `Câu Then cổ và dịch nghĩa, thẻ ${index}` }))

  return (
    <details className="series-details">
      <summary>Giải mã câu Then cổ</summary>
      <PhotoGallery photos={photos} label="Giải mã câu Then cổ" className="photo-gallery--series" />
    </details>
  )
}

function ThenLyrics() {
  const [view, setView] = useState(null)
  const versions = [
    { title: 'Lời Then gốc / Phiên âm', description: 'Lời Then được ghi lại bằng chữ Nôm Tày, Nôm Nùng hoặc chữ Thái cổ. Khi phiên âm sang chữ Latinh, người đọc có thể nhận diện cách phát âm của tiếng dân tộc.' },
    { title: 'Dịch nghĩa tiếng Việt', description: 'Lời hát được diễn giải bằng tiếng Việt phổ thông, giúp người đọc hiểu câu chuyện, lời cầu khấn và ý nghĩa của từng đoạn Then.' },
  ]

  return (
    <article className="card card--padded lyrics-card">
      <h3><ArticleTitleLink slug="loi-then-duoc-ghi-lai-bang-gi">Cách viết, đọc và giải nghĩa</ArticleTitleLink></h3>
      <p className="muted">Chữ Nôm Tày, phiên âm và dịch nghĩa</p>
      <div className="tile-grid tile-grid--two text-columns">
        {versions.map(({ title, description }) => (
          <div key={title} className="lyrics-version">
            <button type="button" className="text-button" aria-pressed={view === title} onClick={() => setView(view === title ? null : title)}>{title}</button>
            {(view === null || view === title) && <p className="muted">{description}</p>}
          </div>
        ))}
      </div>
      <div className="series-details lyrics-article-preview">
        <PhotoGallery photos={nghePhotos.lyrics} label="Ảnh tư liệu ghi chép lời Then" className="photo-gallery--small" previewCount={1} articleSlug="loi-then-duoc-ghi-lai-bang-gi" />
        <h4><ArticleTitleLink slug="loi-then-duoc-ghi-lai-bang-gi" /></h4>
      </div>
      <ThenSeriesGallery />
    </article>
  )
}

function LuteDiagram() {
  return (
    <article className="card card--padded">
      <h3><ArticleTitleLink slug="cau-tao-dan-tinh-tau">Cấu tạo đàn tính tẩu</ArticleTitleLink></h3>
      <div className="lute-diagram">
        <ArticleLink slug="cau-tao-dan-tinh-tau" className="lute-diagram-link" ariaLabel="Đọc bài về cấu tạo đàn tính tẩu">
          <img src={artwork.lute} alt="Minh họa cây đàn tính tẩu" width="1045" height="1657" loading="lazy" />
        </ArticleLink>
        {luteParts.map((parts, index) => (
          <ul key={index} className={`lute-labels lute-labels--${index === 0 ? 'left' : 'right'}`}>
            {parts.map(({ label, photo, anchor }) => (
              <li key={label}><DetailButton title={label} className="lute-label" content={
                <>
                  {photo && <PhotoGallery photos={[photo]} label={`Ảnh ${label}`} captions articleSlug="cau-tao-dan-tinh-tau" articleAnchor={anchor} />}
                  <AudioSlot label={label === 'Thử âm thanh' ? 'Tiếng đàn tính' : `Âm thanh: ${label}`} />
                  {anchor && <div className="article-link-row"><ArticleLink slug="cau-tao-dan-tinh-tau" anchor={anchor}>Tìm hiểu bộ phận này →</ArticleLink></div>}
                </>
              } /></li>
            ))}
          </ul>
        ))}
      </div>
      <div className="media-links">
        <PhotoGallery photos={nghePhotos.lute} label="Ảnh chi tiết đàn tính" className="photo-gallery--small" previewCount={1} articleSlug="cau-tao-dan-tinh-tau" />
      </div>
      <div className="article-link-row article-link-row--center"><ArticleLink slug="cau-tao-dan-tinh-tau">Khám phá cấu tạo đàn tính tẩu →</ArticleLink></div>
    </article>
  )
}

export default function NgheThenPage() {
  return (
    <>
      <PageHeading title="Nghe Then" titleLines={['Nghe', 'Then']} description="Lắng nghe lời Then, tìm hiểu tiếng đàn tính và nhạc cụ truyền thống." illustration={artwork.lute} sound>
        <AudioSlot label="Trình phát nhạc Then và đàn tính" full />
      </PageHeading>

      <Section id="loi-then" number="1" title="Lời Then · Thơ ca và truyền thuyết">
        <div className="split-layout">
          <AudioSlot label="Nghe lời Then" />
          <ThenLyrics />
        </div>
        <div className="cluster">
          <h3>Các thể loại thơ</h3>
          <div className="tile-grid tile-grid--two">
            <div>
              <AudioSlot label="Thơ để hát" description="Lời khấn, cầu an, chúc phúc" />
              <div className="article-link-row"><ArticleLink slug="loi-then-tho-ca-va-ke-chuyen" anchor="the-tho">Tìm hiểu thể thơ →</ArticleLink></div>
            </div>
            <div>
              <AudioSlot label="Thơ để kể chuyện" description="Sử thi, trường ca Then cổ" />
              <div className="article-link-row"><ArticleLink slug="loi-then-tho-ca-va-ke-chuyen" anchor="truong-ca">Tìm hiểu trường ca Then →</ArticleLink></div>
            </div>
          </div>
          <ArticleTeaser slug="loi-then-tho-ca-va-ke-chuyen" />
        </div>
      </Section>

      <Section id="dan-tinh-va-nhac-cu" number="2" title="Đàn tính và nhạc cụ truyền thống" tone="blue">
        <LuteDiagram />
        <div className="tile-grid tile-grid--two cluster">
          <article className="card card--padded">
            <h3><ArticleTitleLink slug="su-tich-cay-dan-tinh">Sự tích cây đàn tính</ArticleTitleLink></h3>
            <div className="tile-grid tile-grid--two instrument-media">
              <AudioSlot label="Lời kể sự tích" />
              <PhotoGallery photos={nghePhotos.story} label="Ảnh sự tích cây đàn tính" className="photo-gallery--card photo-gallery--crop" previewCount={1} articleSlug="su-tich-cay-dan-tinh" />
            </div>
            <p className="media-note muted">Video sự tích sẽ được cập nhật.</p>
          </article>
          <article className="card card--padded">
            <h3><ArticleTitleLink slug="xoc-nhac-va-quat">Xóc nhạc và quạt</ArticleTitleLink></h3>
            <div className="tile-grid tile-grid--two instrument-media">
              <PhotoGallery photos={nghePhotos.percussion} label="Ảnh xóc nhạc và quạt" className="photo-gallery--card photo-gallery--crop" previewCount={1} articleSlug="xoc-nhac-va-quat" />
              <AudioSlot label="Âm thanh nhạc cụ" />
            </div>
          </article>
        </div>
      </Section>

      <Section id="mua-va-trang-phuc" number="3" title="Múa và trang phục trong nghi lễ Then">
        <div className="tile-grid tile-grid--two">
          <article className="card card--padded">
            <h3><ArticleTitleLink slug="mua-chau-va-mua-sluong">Múa Chầu và Múa Sluông</ArticleTitleLink></h3>
            <PhotoGallery photos={dances} label="Ảnh múa Chầu và múa Sluông" className="photo-gallery--card photo-gallery--poster" previewCount={1} articleSlug="mua-chau-va-mua-sluong" />
          </article>
          <article className="card card--padded">
            <h3><ArticleTitleLink slug="trang-phuc-tay-nung-thai">Trang phục Tày, Nùng, Thái</ArticleTitleLink></h3>
            <PhotoGallery photos={costumes} label="Album trang phục Tày, Nùng, Thái" className="photo-gallery--costumes" previewCount={5} captions articleSlug="trang-phuc-tay-nung-thai" />
          </article>
        </div>
        <div className="media-links">
          <ArticleLink slug="mua-chau-va-mua-sluong" anchor="video-mua-chau" className="button button--secondary">Video Múa Chầu</ArticleLink>
          <ArticleLink slug="mua-chau-va-mua-sluong" anchor="video-mua-sluong" className="button button--secondary">Video Múa Sluông</ArticleLink>
        </div>
      </Section>

      <JourneyLinks items={[
        { to: '/gap-then', label: 'Gặp Then →', secondary: false },
        { to: '/cung-then-luu-thanh#talkshow-va-trai-nghiem', label: 'Tham gia talkshow và hoạt động', secondary: true },
      ]} />
    </>
  )
}
