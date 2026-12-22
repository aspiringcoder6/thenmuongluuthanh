import { useState } from 'react'
import ArticleLink, { ArticleTitleLink } from '../components/ArticleLink.jsx'
import ArticleTeaser from '../components/ArticleTeaser.jsx'
import AudioPlayer from '../components/AudioPlayer.jsx'
import Carousel from '../components/Carousel.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { DetailButton, JourneyLinks, MediaCard, PageHeading, Section, VideoPlayer } from '../components/Wireframe.jsx'
import { artwork } from '../artwork.js'
import { audio, video } from '../media.js'
import { hieuPhotos } from '../thenPhotos.js'

const introduction = [
  { title: 'Định nghĩa và ý nghĩa', photos: hieuPhotos.definition, description: 'Then trong đời sống và thế giới tâm linh.', anchor: 'dinh-nghia' },
  { title: 'Cộng đồng và vùng miền', photos: hieuPhotos.communities, description: 'Thực hành Then trong cộng đồng người Tày, Nùng và Thái.', anchor: 'cong-dong' },
  { title: 'Di sản UNESCO', photos: hieuPhotos.unesco, description: 'Thực hành Then trong danh sách di sản văn hóa phi vật thể.', anchor: 'unesco' },
]

const rituals = [
  { name: 'Cầu an', photo: hieuPhotos.rituals[0], anchor: 'cau-an' },
  { name: 'Cầu mùa', photo: hieuPhotos.rituals[1], anchor: 'cau-mua' },
  { name: 'Chữa bệnh', photo: hieuPhotos.rituals[2], anchor: 'chua-benh' },
  { name: 'Cấp sắc', photo: hieuPhotos.rituals[3], anchor: 'cap-sac' },
  { name: 'Cầu Tự', photo: hieuPhotos.rituals[4], anchor: 'cau-tu' },
]

const worlds = [
  { name: 'Mường Trời', figure: 'Ngọc Hoàng (Vua Trời)', description: 'Đấng tối cao ban quyền năng cho Thầy Then.', photo: hieuPhotos.figures[0], anchor: 'ngoc-hoang' },
  { name: 'Mường Đất', figure: 'Các vị thần linh và Tiên nữ', description: 'Bà Mụ, Thần sông, Thần núi.', photo: hieuPhotos.figures[1], anchor: 'than-linh' },
  { name: 'Mường Nước', figure: 'Đoàn âm binh / Quân binh', description: 'Đội quân trợ giúp Thầy Then hành lễ.', photo: hieuPhotos.figures[2], anchor: 'am-binh' },
]

const journeyStops = [
  { x: 50, y: 165, title: 'Từ Mường Đất', photos: hieuPhotos.journeyOverview, anchor: 'muong-dat-muong-troi' },
  { x: 157, y: 135, title: 'Khởi hành và báo cáo', photos: [hieuPhotos.journeyStages[0]], anchor: 'khoi-hanh' },
  { x: 286, y: 165, title: 'Vượt chướng ngại, đi qua các bản Mường Trời', photos: [hieuPhotos.journeyStages[1]], anchor: 'vuot-chuong-ngai' },
  { x: 422, y: 108, title: 'Nghỉ ở cửa quan', anchor: 'nghi-cua-quan' },
  { x: 659, y: 108, title: 'Dâng lễ ở cửa cao nhất', photos: [hieuPhotos.journeyStages[2]], anchor: 'dang-le' },
  { x: 758, y: 70, title: 'Hồi hương về Mường Đất', photos: [hieuPhotos.journeyStages[3]], anchor: 'hoi-huong' },
]

const questions = [
  { question: 'Then là mê tín dị đoan?', answer: 'Then là thực hành tín ngưỡng dân gian, gắn với đời sống tinh thần và sự gắn kết của cộng đồng.', photos: hieuPhotos.faqBelief, article: 'then-co-phai-la-me-tin' },
  { question: 'Chỉ người lớn tuổi mới nghe Then?', answer: 'Người trẻ cũng tiếp cận Then qua âm nhạc đương đại và các hoạt động cộng đồng.', photos: hieuPhotos.faqAge, article: 'nguoi-tre-nghe-then' },
  { question: 'Thầy Then chỉ cần hát hay là đủ?', answer: 'Vai trò của Thầy Then còn gắn với nghi lễ cấp sắc, sự am hiểu phong tục và đạo đức.', photos: hieuPhotos.faqPractice, article: 'thay-then-can-nhung-gi' },
]

function ThenTypes() {
  const [ceremonial, setCeremonial] = useState(true)

  return (
    <div className="cluster then-types">
      <div className="ritual-types" role="group" aria-label="Hình thức Then">
        <button type="button" className="button button--secondary" aria-pressed={ceremonial} onClick={() => setCeremonial(true)}>Then nghi lễ</button>
        <button type="button" className="button button--secondary" aria-pressed={!ceremonial} onClick={() => setCeremonial(false)}>Then văn nghệ / Then sân khấu</button>
      </div>
      {ceremonial ? (
        <div className="then-type-panel">
          <h3><ArticleTitleLink slug="cac-nghi-le-then">Các nghi lễ Then phổ biến</ArticleTitleLink></h3>
          <Carousel label="Các nghi lễ Then" size="five">
            {rituals.map(({ name, photo, anchor }) => (
              <li className="ritual-card" key={name}>
                <PhotoGallery photos={[photo]} label={`Ảnh ${name}`} className="photo-gallery--series" articleSlug="cac-nghi-le-then" articleAnchor={anchor} />
                <ArticleTitleLink slug="cac-nghi-le-then" anchor={anchor}>{name}</ArticleTitleLink>
              </li>
            ))}
          </Carousel>
        </div>
      ) : (
        <div className="then-type-panel">
          <h3>Then văn nghệ / Then sân khấu</h3>
          <div className="tile-grid tile-grid--two video-grid">
            <VideoPlayer {...video.stage} />
            <MediaCard title={<ArticleTitleLink slug="then-nghi-le-va-then-van-nghe" anchor="then-van-nghe">Biểu diễn Then</ArticleTitleLink>} media={
              <PhotoGallery photos={hieuPhotos.stage} label="Ảnh Then văn nghệ" className="photo-gallery--card" previewCount={1} articleSlug="then-nghi-le-va-then-van-nghe" articleAnchor="then-van-nghe" />
            } />
          </div>
        </div>
      )}
      <ArticleTeaser slug="then-nghi-le-va-then-van-nghe" />
    </div>
  )
}

function WorldDiagram() {
  return (
    <div className="world-diagram" role="group" aria-labelledby="world-root">
      <h3 className="world-label" id="world-root">Mường Trời</h3>
      <p className="world-legend muted">Thế giới tâm linh</p>
      <ul className="world-branches">
        {worlds.map(({ name, figure, description, photo, anchor }) => (
          <li className="world-branch" key={name}>
            <h4 className="world-label">{name}</h4>
            <article className="card world-card">
              <PhotoGallery photos={[photo]} label={`Ảnh ${figure}`} className="photo-gallery--card" articleSlug="the-gioi-nhan-vat" articleAnchor={anchor} />
              <strong><ArticleTitleLink slug="the-gioi-nhan-vat" anchor={anchor}>{figure}</ArticleTitleLink></strong>
              <span className="muted">{description}</span>
            </article>
          </li>
        ))}
      </ul>
      <div className="media-links">
        <PhotoGallery photos={hieuPhotos.figuresCover} label="Bìa bộ ảnh Thế giới nhân vật" className="photo-gallery--small photo-gallery--series" articleSlug="the-gioi-nhan-vat" />
      </div>
      <h3 className="world-article-title"><ArticleTitleLink slug="the-gioi-nhan-vat">Khám phá thế giới nhân vật trong hát Then</ArticleTitleLink></h3>
    </div>
  )
}

function ThenJourney() {
  return (
    <article className="card card--padded cluster then-journey">
      <h3><ArticleTitleLink slug="hanh-trinh-len-muong-troi">Hành trình đi Then lên Mường Trời</ArticleTitleLink></h3>
      <p className="muted">Cung đường hành lễ vượt ải, sông, núi của Thầy Then.</p>
      <div className="journey-map">
        <svg viewBox="0 0 800 220" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 165 C88 145 116 135 157 135 S234 166 286 165 S380 140 422 108 S504 68 540 80 S621 108 659 108" />
          <path d="M659 108 Q724 114 758 70" strokeDasharray="6 5" />
        </svg>
        <ol aria-label="Các chặng lên Mường Trời">
          {journeyStops.map(({ x, y, title, photos, anchor }, index) => (
            <li key={x} style={{ '--pin-x': `${x / 8}%`, '--pin-y': `${y / 2.2}%` }}>
              <DetailButton title={`Chặng ${index + 1} lên Mường Trời`} className="map-pin" ariaLabel={`Chặng ${index + 1}`} content={
                <>
                  <h3><ArticleTitleLink slug="hanh-trinh-len-muong-troi" anchor={anchor}>{title}</ArticleTitleLink></h3>
                  {photos && <PhotoGallery photos={photos} label={`Ảnh ${title}`} captions articleSlug="hanh-trinh-len-muong-troi" articleAnchor={anchor} />}
                  <div className="article-link-row"><ArticleLink slug="hanh-trinh-len-muong-troi" anchor={anchor}>Đọc về chặng này →</ArticleLink></div>
                </>
              }>{index + 1}</DetailButton>
            </li>
          ))}
        </ol>
      </div>
      <div className="media-links journey-article-preview">
        <PhotoGallery photos={hieuPhotos.journeyOverview} label="Ảnh hành trình lên Mường Trời" className="photo-gallery--small" previewCount={1} articleSlug="hanh-trinh-len-muong-troi" />
        <ArticleLink slug="hanh-trinh-len-muong-troi">Đọc toàn bộ hành trình →</ArticleLink>
      </div>
    </article>
  )
}

export default function HieuThenPage() {
  return (
    <>
      <PageHeading title="Hiểu Then" titleLines={['Hiểu', 'Then']} description="Tìm hiểu cội nguồn, nghi lễ và thế giới nhân vật trong Then." illustration={artwork.bell} sound={audio.theme}>
        <AudioPlayer label="Lời mở đầu của Thầy Then" src={audio.introduction} />
      </PageHeading>

      <Section id="then-la-gi" number="1" title="Then là gì? Nguồn gốc và di sản">
        <div className="tile-grid tile-grid--three">
          {introduction.map(({ title, photos, description, anchor }, index) => (
            <MediaCard key={title} title={<ArticleTitleLink slug="thuc-hanh-then" anchor={index === 0 ? undefined : anchor}>{title}</ArticleTitleLink>} description={description} media={
              <PhotoGallery photos={photos} label={`Ảnh ${title}`} className="photo-gallery--card photo-gallery--crop" previewCount={1} articleSlug="thuc-hanh-then" articleAnchor={index === 0 ? undefined : anchor} />
            } />
          ))}
        </div>
        <ThenTypes />
      </Section>

      <Section id="the-gioi-nhan-vat" number="2" title="Thế giới nhân vật và Mường Trời" tone="blue">
        <WorldDiagram />
        <ThenJourney />
      </Section>

      <Section id="hieu-lam-thuong-gap" number="3" title="Hiểu lầm thường gặp (FAQ)">
        <div className="faq-list">
          {questions.map(({ question, answer, photos, article }) => (
            <article className="card faq" key={question}>
              <PhotoGallery photos={photos} label={`Ảnh: ${question}`} className="photo-gallery--card" previewCount={1} articleSlug={article} />
              <div className="faq-preview-copy">
                <h3><ArticleTitleLink slug={article}>{question}</ArticleTitleLink></h3>
                <details>
                  <summary>Tóm tắt</summary>
                  <p className="faq-answer muted">{answer}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <JourneyLinks title="Bước tiếp theo: Nghe thanh âm Then" items={[
        { to: '/nghe-then', label: 'Khám phá Nghe Then →', secondary: false },
        { to: '/gap-then', label: 'Gặp thầy Then và nghệ nhân', secondary: true },
      ]} />
    </>
  )
}
