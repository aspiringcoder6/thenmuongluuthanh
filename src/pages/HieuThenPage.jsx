import { useState } from 'react'
import Carousel from '../components/Carousel.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { AudioSlot, DetailButton, JourneyLinks, MediaCard, MediaSlot, PageHeading, Section } from '../components/Wireframe.jsx'
import { artwork } from '../artwork.js'
import { hieuPhotos } from '../thenPhotos.js'

const introduction = [
  { title: 'Định nghĩa và ý nghĩa', photos: hieuPhotos.definition, description: 'Then trong đời sống và thế giới tâm linh.' },
  { title: 'Cộng đồng và vùng miền', photos: hieuPhotos.communities, description: 'Thực hành Then trong cộng đồng người Tày, Nùng và Thái.' },
  { title: 'Di sản UNESCO', photos: hieuPhotos.unesco, description: 'Thực hành Then trong danh sách di sản văn hóa phi vật thể.' },
]

const rituals = [
  { name: 'Cầu an', photo: hieuPhotos.rituals[0] },
  { name: 'Cầu mùa', photo: hieuPhotos.rituals[1] },
  { name: 'Chữa bệnh', photo: hieuPhotos.rituals[2] },
  { name: 'Kèm cấp sắc', photo: hieuPhotos.rituals[3] },
  { name: 'Kỳ yên', photo: hieuPhotos.rituals[0] },
]

const worlds = [
  { name: 'Mường Trời', figure: 'Ngọc Hoàng (Vua Trời)', description: 'Đấng tối cao ban quyền năng cho Thầy Then.', photo: hieuPhotos.figures[0] },
  { name: 'Mường Đất', figure: 'Các vị thần linh và Tiên nữ', description: 'Bà Mụ, Thần sông, Thần núi.', photo: hieuPhotos.figures[1] },
  { name: 'Mường Nước', figure: 'Đoàn âm binh / Quân binh', description: 'Đội quân trợ giúp Thầy Then hành lễ.', photo: hieuPhotos.figures[2] },
]

const journeyStops = [
  { x: 50, y: 165, title: 'Từ Mường Đất', photos: hieuPhotos.journeyOverview },
  { x: 157, y: 135, title: 'Khởi hành và báo cáo', photos: [hieuPhotos.journeyStages[0]] },
  { x: 286, y: 165, title: 'Vượt chướng ngại, đi qua các bản Mường Trời', photos: [hieuPhotos.journeyStages[1]] },
  { x: 422, y: 108, title: 'Nghỉ ở cửa quan' },
  { x: 659, y: 108, title: 'Dâng lễ ở cửa cao nhất', photos: [hieuPhotos.journeyStages[2]] },
  { x: 758, y: 70, title: 'Hồi hương về Mường Đất', photos: [hieuPhotos.journeyStages[3]] },
]

const questions = [
  { question: 'Then là mê tín dị đoan?', answer: 'Then là thực hành tín ngưỡng dân gian, gắn với đời sống tinh thần và sự gắn kết của cộng đồng.', photos: hieuPhotos.faqBelief },
  { question: 'Chỉ người lớn tuổi mới nghe Then?', answer: 'Người trẻ cũng tiếp cận Then qua âm nhạc đương đại và các hoạt động cộng đồng.', photos: hieuPhotos.faqAge },
  { question: 'Thầy Then chỉ cần hát hay là đủ?', answer: 'Vai trò của Thầy Then còn gắn với nghi lễ cấp sắc, sự am hiểu phong tục và đạo đức.', photos: hieuPhotos.faqPractice },
]

function ThenTypes() {
  const [ceremonial, setCeremonial] = useState(true)
  const ceremonyPhotos = [...hieuPhotos.ceremony, ...hieuPhotos.ritualSeries]

  return (
    <div className="cluster then-types">
      <div className="ritual-types" role="group" aria-label="Hình thức Then">
        <button type="button" className="button button--secondary" aria-pressed={ceremonial} onClick={() => setCeremonial(true)}>Then nghi lễ</button>
        <button type="button" className="button button--secondary" aria-pressed={!ceremonial} onClick={() => setCeremonial(false)}>Then văn nghệ / Then sân khấu</button>
      </div>
      {ceremonial ? (
        <div className="then-type-panel">
          <h3>Các nghi lễ Then phổ biến</h3>
          <Carousel label="Các nghi lễ Then" size="five">
            {rituals.map(({ name, photo }) => (
              <li className="ritual-card" key={name}>
                <PhotoGallery photos={[photo]} label={`Ảnh ${name}`} className="photo-gallery--series" />
                <span>{name}</span>
              </li>
            ))}
          </Carousel>
          <div className="media-links">
            <PhotoGallery photos={ceremonyPhotos} label="Ảnh tư liệu Then nghi lễ" className="photo-gallery--small photo-gallery--series" previewCount={1} captions />
          </div>
        </div>
      ) : (
        <div className="then-type-panel">
          <h3>Then văn nghệ / Then sân khấu</h3>
          <MediaCard title="Biểu diễn Then" media={
            <PhotoGallery photos={hieuPhotos.stage} label="Ảnh Then văn nghệ" className="photo-gallery--card" previewCount={1} />
          } />
        </div>
      )}
    </div>
  )
}

function WorldDiagram() {
  return (
    <div className="world-diagram" role="group" aria-labelledby="world-root">
      <h3 className="world-label" id="world-root">Mường Trời</h3>
      <p className="world-legend muted">Thế giới tâm linh</p>
      <ul className="world-branches">
        {worlds.map(({ name, figure, description, photo }) => (
          <li className="world-branch" key={name}>
            <h4 className="world-label">{name}</h4>
            <article className="card world-card">
              <PhotoGallery photos={[photo]} label={`Ảnh ${figure}`} className="photo-gallery--card" />
              <strong>{figure}</strong>
              <span className="muted">{description}</span>
            </article>
          </li>
        ))}
      </ul>
      <div className="media-links">
        <PhotoGallery photos={hieuPhotos.figuresCover} label="Bìa bộ ảnh Thế giới nhân vật" className="photo-gallery--small photo-gallery--series" />
      </div>
    </div>
  )
}

function ThenJourney() {
  return (
    <article className="card card--padded cluster then-journey">
      <h3>Hành trình đi Then lên Mường Trời</h3>
      <p className="muted">Cung đường hành lễ vượt ải, sông, núi của Thầy Then.</p>
      <div className="journey-map">
        <svg viewBox="0 0 800 220" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 165 C88 145 116 135 157 135 S234 166 286 165 S380 140 422 108 S504 68 540 80 S621 108 659 108" />
          <path d="M659 108 Q724 114 758 70" strokeDasharray="6 5" />
        </svg>
        <ol aria-label="Các chặng lên Mường Trời">
          {journeyStops.map(({ x, y, title, photos }, index) => (
            <li key={x} style={{ '--pin-x': `${x / 8}%`, '--pin-y': `${y / 2.2}%` }}>
              <DetailButton title={`Chặng ${index + 1} lên Mường Trời`} className="map-pin" ariaLabel={`Chặng ${index + 1}`} content={
                <><h3>{title}</h3>{photos && <PhotoGallery photos={photos} label={`Ảnh ${title}`} captions />}</>
              }>{index + 1}</DetailButton>
            </li>
          ))}
        </ol>
      </div>
    </article>
  )
}

export default function HieuThenPage() {
  return (
    <>
      <PageHeading title="Hiểu Then" titleLines={['Hiểu', 'Then']} description="Tìm hiểu cội nguồn, nghi lễ và thế giới nhân vật trong Then." illustration={artwork.bell} sound>
        <AudioSlot label="Lời mở đầu của Thầy Then" />
      </PageHeading>

      <Section id="then-la-gi" number="1" title="Then là gì? Nguồn gốc và di sản">
        <div className="tile-grid tile-grid--three">
          {introduction.map(({ title, photos, description }, index) => (
            <MediaCard key={title} title={title} description={description} media={
              <PhotoGallery photos={photos} label={`Ảnh ${title}`} className="photo-gallery--card photo-gallery--crop" previewCount={1} />
            } action={index === 0 && (
              <DetailButton title="Video giới thiệu về Then" label="Video giới thiệu" content={<MediaSlot label="Video giới thiệu về Then" kind="video" />} />
            )} />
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
          {questions.map(({ question, answer, photos }) => (
            <details className="card faq" key={question}>
              <summary>{question}</summary>
              <p className="faq-answer muted">{answer}</p>
              <div className="faq-photos">
                <PhotoGallery photos={photos} label={`Ảnh: ${question}`} className="photo-gallery--small" previewCount={1} />
              </div>
            </details>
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
