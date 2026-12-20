import { DetailButton, JourneyLinks, MediaSlot, PageHeading, Section, TextSlot } from '../components/Wireframe.jsx'
import { artwork } from '../artwork.js'

const sections = [
  { id: 'thay-then', title: 'Thầy Then', number: '01' },
  { id: 'nghe-nhan-lam-dan', title: 'Nghệ nhân làm đàn', number: '02' },
]

const milestones = ['Cơ duyên với Then', 'Quá trình học nghề', 'Thực hành Then']
const steps = ['Chọn vật liệu', 'Làm bầu đàn', 'Lắp cần và dây', 'Chỉnh âm']

export default function GapThenPage() {
  return (
    <>
      <PageHeading title="Gặp Then" titleLines={['Gặp', 'Then']} description="Gặp người thực hành Then và nghệ nhân làm đàn tính." illustration={artwork.tay} sections={sections} />

      <Section {...sections[0]}>
        <article className="card card--padded feature-card">
          <MediaSlot label="Ảnh thầy Then" shape="portrait" />
          <div>
            <h3>Chân dung thầy Then</h3>
            <p className="muted">Tên nhân vật · Địa phương</p>
            <TextSlot />
            <DetailButton title="Câu chuyện của thầy Then" label="Đọc câu chuyện →" className="button" />
          </div>
        </article>
        <div className="cluster">
          <h3>Đường vào nghề</h3>
          <ol className="timeline">
            {milestones.map((milestone, index) => (
              <li key={milestone}>
                <DetailButton title={milestone} className="timeline-button">
                  <span aria-hidden="true">{index + 1}</span><span>{milestone}</span>
                </DetailButton>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section {...sections[1]} tone="blue">
        <article className="card card--padded feature-card feature-card--reverse">
          <div>
            <h3>Góc khuất sau tiếng đàn</h3>
            <TextSlot />
            <DetailButton title="Phỏng vấn nghệ nhân làm đàn" label="Đọc phỏng vấn →" />
          </div>
          <MediaSlot label="Ảnh nghệ nhân" />
        </article>
        <div className="cluster">
          <h3>Quy trình chế tác đàn tính</h3>
          <ol className="tile-grid tile-grid--four process-list">
            {steps.map((name, index) => (
              <li className="card" key={name}>
                <DetailButton title={name} className="process-step" content={<MediaSlot label="Ảnh công đoạn" />}>
                  <MediaSlot label="Ảnh công đoạn" />
                  <small>Bước {String(index + 1).padStart(2, '0')}</small>
                  <strong>{name}</strong>
                </DetailButton>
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
