import { useState } from 'react'
import { artwork, thenSeries } from '../artwork.js'
import { AudioSlot, DetailButton, JourneyLinks, PageHeading, Section, TextSlot } from '../components/Wireframe.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { nghePhotos } from '../thenPhotos.js'

const costumeCaptions = ['Nữ Tày', 'Nam Tày', 'Nữ Nùng', 'Nam Nùng', 'Nữ Thái', 'Nam và nữ Thái']
const costumes = [0, 2, 4, 1, 3, 5].map((index) => ({ ...nghePhotos.costumes[index], caption: costumeCaptions[index] }))
const [muaChau, muaSluong, dancePoster, ...dancePhotos] = nghePhotos.dance
const dances = [dancePoster, muaChau, muaSluong, ...dancePhotos]

const luteParts = [
  [{ label: 'Cần đàn', photo: nghePhotos.lute[1] }, { label: 'Thử âm thanh' }, { label: 'Bầu đàn (quả bầu khô)', photo: nghePhotos.lute[0] }],
  [{ label: 'Chốt đàn / Tai đàn', photo: nghePhotos.lute[2] }, { label: 'Dây đàn (2 dây / 3 dây)', photo: nghePhotos.lute[3] }, { label: 'Mặt đàn', photo: nghePhotos.lute[0] }, { label: 'Dây thắt' }],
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
  const versions = ['Lời Then gốc / Phiên âm', 'Dịch nghĩa tiếng Việt']

  return (
    <article className="card card--padded lyrics-card">
      <h3>Cách viết, đọc và giải nghĩa</h3>
      <p className="muted">Chữ Nôm Tày, phiên âm và dịch nghĩa</p>
      <div className="tile-grid tile-grid--two text-columns">
        {versions.map((version) => (
          <div key={version}>
            <button type="button" className="text-button" aria-pressed={view === version} onClick={() => setView(view === version ? null : version)}>{version}</button>
            {(view === null || view === version) && <TextSlot />}
          </div>
        ))}
      </div>
      <div className="series-details">
        <PhotoGallery photos={nghePhotos.lyrics} label="Ảnh tư liệu ghi chép lời Then" className="photo-gallery--small" previewCount={1} captions />
      </div>
      <ThenSeriesGallery />
    </article>
  )
}

function LuteDiagram() {
  return (
    <article className="card card--padded">
      <h3>Cấu tạo đàn tính tẩu</h3>
      <div className="lute-diagram">
        <img src={artwork.lute} alt="Minh họa cây đàn tính tẩu" width="1045" height="1657" loading="lazy" />
        {luteParts.map((parts, index) => (
          <ul key={index} className={`lute-labels lute-labels--${index === 0 ? 'left' : 'right'}`}>
            {parts.map(({ label, photo }) => (
              <li key={label}><DetailButton title={label} className="lute-label" content={
                <>
                  {photo && <PhotoGallery photos={[photo]} label={`Ảnh ${label}`} captions />}
                  <AudioSlot label={label === 'Thử âm thanh' ? 'Tiếng đàn tính' : `Âm thanh: ${label}`} />
                </>
              } /></li>
            ))}
          </ul>
        ))}
      </div>
      <div className="media-links">
        <PhotoGallery photos={nghePhotos.lute} label="Ảnh chi tiết đàn tính" className="photo-gallery--small" previewCount={1} captions />
      </div>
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
            <AudioSlot label="Thơ để hát" description="Lời khấn, cầu an, chúc phúc" />
            <AudioSlot label="Thơ để kể chuyện" description="Sử thi, trường ca Then cổ" />
          </div>
        </div>
      </Section>

      <Section id="dan-tinh-va-nhac-cu" number="2" title="Đàn tính và nhạc cụ truyền thống" tone="blue">
        <LuteDiagram />
        <div className="tile-grid tile-grid--two cluster">
          <article className="card card--padded">
            <h3>Sự tích cây đàn tính</h3>
            <div className="tile-grid tile-grid--two instrument-media">
              <AudioSlot label="Lời kể sự tích" />
              <PhotoGallery photos={nghePhotos.story} label="Ảnh sự tích cây đàn tính" className="photo-gallery--card photo-gallery--crop" previewCount={1} />
            </div>
            <p className="media-note muted">Video sự tích sẽ được cập nhật.</p>
          </article>
          <article className="card card--padded">
            <h3>Xóc nhạc và quạt</h3>
            <div className="tile-grid tile-grid--two instrument-media">
              <PhotoGallery photos={nghePhotos.percussion} label="Ảnh xóc nhạc và quạt" className="photo-gallery--card photo-gallery--crop" previewCount={1} />
              <AudioSlot label="Âm thanh nhạc cụ" />
            </div>
          </article>
        </div>
      </Section>

      <Section id="mua-va-trang-phuc" number="3" title="Múa và trang phục trong nghi lễ Then">
        <div className="tile-grid tile-grid--two">
          <article className="card card--padded">
            <h3>Múa Chầu và Múa Sluông</h3>
            <PhotoGallery photos={dances} label="Ảnh múa Chầu và múa Sluông" className="photo-gallery--card photo-gallery--poster" previewCount={1} />
            <p className="media-note muted">Video điệu múa sẽ được cập nhật.</p>
          </article>
          <article className="card card--padded">
            <h3>Trang phục Tày, Nùng, Thái</h3>
            <PhotoGallery photos={costumes} label="Album trang phục Tày, Nùng, Thái" className="photo-gallery--costumes" previewCount={5} captions />
          </article>
        </div>
        <div className="media-links">
          <button type="button" className="button button--secondary" disabled>Video Múa Chầu</button>
          <button type="button" className="button button--secondary" disabled>Video Múa Sluông</button>
        </div>
      </Section>

      <JourneyLinks items={[
        { to: '/gap-then', label: 'Gặp Then →', secondary: false },
        { to: '/cung-then-luu-thanh#talkshow-va-trai-nghiem', label: 'Tham gia talkshow và hoạt động', secondary: true },
      ]} />
    </>
  )
}
