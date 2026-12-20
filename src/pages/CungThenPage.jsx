import { DetailButton, JourneyLinks, MediaCard, MediaSlot, PageHeading, Section } from '../components/Wireframe.jsx'
import { artwork } from '../artwork.js'

const sections = [
  { id: 'talkshow-va-trai-nghiem', title: 'Talkshow và trải nghiệm', number: '01' },
  { id: 'lan-toa', title: 'Lan tỏa', number: '02' },
]

export default function CungThenPage() {
  return (
    <>
      <PageHeading title="Cùng Then Lưu Thanh" titleLines={['Cùng Then', 'Lưu Thanh']} description="Từ những cuộc trò chuyện đến cách người trẻ lan tỏa Then." illustration={artwork.thai} sections={sections} />

      <Section {...sections[0]}>
        <article className="talkshow-recap">
          <MediaSlot label="Video talkshow" shape="wide" kind="video" />
          <h3>Recap talkshow</h3>
          <p className="muted">Bản ghi và phần tóm tắt talkshow sẽ được cập nhật.</p>
        </article>
        <div className="cluster">
          <h3>Khách mời và những chia sẻ</h3>
          <div className="tile-grid tile-grid--three">
            {[1, 2, 3].map((number) => (
              <article className="card guest-card" key={number}>
                <span className="guest-avatar" aria-hidden="true" />
                <div>
                  <h4>Khách mời {number}</h4>
                  <DetailButton title={`Chia sẻ của khách mời ${number}`} label="Xem chia sẻ →" className="text-button" ariaLabel={`Xem chia sẻ của khách mời ${number}`} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section {...sections[1]} tone="blue">
        <article className="card card--padded feature-card">
          <MediaSlot label="Video chương trình" kind="video" />
          <div>
            <h3>Then lên sóng truyền hình</h3>
            <p>“Tích tịch tình tang”</p>
            <button className="button button--secondary" type="button" disabled>Xem video →</button>
          </div>
        </article>
        <div className="cluster">
          <h3>Những dự án, mô hình Then đã có</h3>
          <div className="tile-grid tile-grid--three">
            {[1, 2, 3].map((number) => (
              <MediaCard key={number} title={`Dự án ${number}`} label="Ảnh dự án" action={
                <DetailButton title={`Dự án ${number}`} label="Xem dự án →" className="text-button" ariaLabel={`Xem dự án ${number}`} />
              } />
            ))}
          </div>
        </div>
        <article className="card card--padded feature-card feature-card--reverse cluster">
          <div>
            <h3>Người trẻ lan tỏa Then bằng cách nào?</h3>
            <DetailButton title="Người trẻ lan tỏa Then bằng cách nào?" label="Đọc câu chuyện →" className="button" />
          </div>
          <MediaSlot label="Ảnh hoạt động" />
        </article>
      </Section>

      <JourneyLinks items={[
        { to: '/gap-then', label: '← Gặp Then' },
        { to: '/#lien-he', label: 'Liên hệ →' },
      ]} />
    </>
  )
}
