import { Link } from 'react-router-dom'
import AmbientBackdrop from '../components/AmbientBackdrop.jsx'
import Carousel from '../components/Carousel.jsx'
import { MediaSlot, RouteButton, Section, SoundToggle } from '../components/Wireframe.jsx'
import { artwork } from '../artwork.js'
import { siteName, topicLinks } from '../site.js'

const topicIllustrations = {
  '/hieu-then': { src: artwork.landscape, fit: 'cover' },
  '/nghe-then': { src: artwork.lute, fit: 'instrument' },
  '/gap-then': { src: artwork.tay, fit: 'figure' },
  '/cung-then-luu-thanh': { src: artwork.performance, fit: 'cover' },
}

const gallery = [
  { label: 'Minh họa hát Then và đàn tính', src: artwork.performance, fit: 'cover' },
  { label: 'Phong cảnh trong bộ nhận diện dự án', src: artwork.landscape, fit: 'cover' },
  { label: 'Minh họa người Tày chơi đàn tính', src: artwork.tay },
  { label: 'Minh họa người Thái chơi đàn tính', src: artwork.thai },
  { label: 'Minh họa trang phục Nùng', src: artwork.nung },
]

export default function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-scenery" aria-hidden="true">
          <img className="hero-mountains" src={artwork.mountains} alt="" width="1958" height="745" />
        </div>
        <AmbientBackdrop />
        <div className="container home-hero-inner">
          <div className="home-intro">
            <h1 id="home-title"><img className="hero-logo" src={artwork.coverLogo} alt={siteName} width="492" height="364" fetchPriority="high" /></h1>
            <p className="home-summary">Khám phá Then của người Tày, Nùng và Thái qua lời hát, tiếng đàn tính và những câu chuyện gìn giữ di sản.</p>
            <div className="home-actions">
              <Link className="button button--accent" to="#kham-pha">Khám phá Then <span aria-hidden="true">↓</span></Link>
              <RouteButton to="#ve-du-an" secondary>Tìm hiểu dự án</RouteButton>
            </div>
          </div>
          <div className="home-instrument">
            <SoundToggle label="Nhạc nền Then / đàn tính" />
            <img src={artwork.lute} alt="Minh họa cây đàn tính" width="1045" height="1657" />
            <SoundToggle label="Nghe tiếng đàn tính" />
          </div>
        </div>
      </section>

      <Section id="ve-du-an" title="Về dự án">
        <Carousel label="Ảnh về Then" autoPlay>
          {gallery.map(({ label, ...image }) => (
            <li key={label}><figure><MediaSlot label={label} {...image} /><figcaption>{label}</figcaption></figure></li>
          ))}
        </Carousel>
        <div className="project-topics">
          <article className="card card--padded project-topic">
            <h3>Ý nghĩa tên gọi</h3>
            <p>Then Mạch Lưu Thanh là tên dự án giới thiệu Then qua âm nhạc, nghi lễ và câu chuyện của người thực hành.</p>
          </article>
          <article className="card card--padded project-topic">
            <h3>Sứ mệnh và đối tượng</h3>
            <p>Dự án mở một lối tìm hiểu Then cho người trẻ và những ai quan tâm đến di sản của người Tày, Nùng và Thái.</p>
          </article>
          <article className="card card--padded project-topic">
            <h3>Đội ngũ và đơn vị bảo trợ</h3>
            <p className="muted">Thông tin sẽ được cập nhật.</p>
          </article>
        </div>
        <ul className="partner-strip" aria-label="Logo các đơn vị bảo trợ">
          {Array.from({ length: 7 }, (_, index) => <li key={index}><MediaSlot label="Logo đơn vị" shape="logo" /></li>)}
        </ul>
        <div className="article-link-row">
          <RouteButton to="/cung-then-luu-thanh#bao-chi" secondary>Báo chí viết về dự án <span aria-hidden="true">→</span></RouteButton>
        </div>
      </Section>

      <Section id="kham-pha" title="Khám phá Then" tone="warm">
        <div className="tile-grid tile-grid--four topic-grid">
          {topicLinks.map(({ to, label }) => {
            const { src, fit } = topicIllustrations[to]
            return (
              <Link className="topic-tile" key={to} to={to}>
                <img className={`topic-art topic-art--${fit}`} src={src} alt="" loading="lazy" />
                <span className="topic-label">{label}<span className="topic-arrow" aria-hidden="true">↗</span></span>
              </Link>
            )
          })}
        </div>
      </Section>

      <Section id="lien-he" title="Liên hệ / Đồng hành" tone="blue">
        <div className="contact-layout">
          <article className="card card--padded">
            <h3>Gửi câu chuyện, tư liệu, đề xuất hợp tác</h3>
            <ul className="contact-options">
              <li>Gửi câu chuyện và tư liệu về Then</li>
              <li>Đề xuất hợp tác hoặc đồng hành cùng dự án</li>
            </ul>
          </article>
          <div className="contact-actions">
            <button type="button" className="button button--secondary" disabled>Gửi câu chuyện</button>
            <button type="button" className="button button--secondary" disabled>Đồng hành cùng chúng tôi</button>
          </div>
        </div>
      </Section>
    </>
  )
}
