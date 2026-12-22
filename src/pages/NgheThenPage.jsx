import { Fragment } from 'react'
import { artwork } from '../artwork.js'
import { audio, video } from '../media.js'
import ArticleLink, { ArticleTitleLink } from '../components/ArticleLink.jsx'
import ArticleTeaser from '../components/ArticleTeaser.jsx'
import AudioPlayer from '../components/AudioPlayer.jsx'
import { JourneyLinks, PageHeading, Section, VideoPlayer } from '../components/Wireframe.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { nghePhotos } from '../thenPhotos.js'

const costumeCaptions = ['Nữ Tày', 'Nam Tày', 'Nữ Nùng', 'Nam Nùng', 'Nữ Thái', 'Nam và nữ Thái']
const costumes = [0, 2, 4, 1, 3, 5].map((index) => ({ ...nghePhotos.costumes[index], caption: costumeCaptions[index] }))
const [muaChau, muaSluong, dancePoster, ...dancePhotos] = nghePhotos.dance
const dances = [dancePoster, muaChau, muaSluong, ...dancePhotos]

const luteParts = [
  ['Cần đàn', 'Thử âm thanh', 'Bầu đàn (quả bầu khô)'],
  ['Chốt đàn / Tai đàn', 'Dây đàn (2 dây / 3 dây)', 'Mặt đàn', 'Dây thắt'],
]

const verses = [
  {
    original: 'Pò mè liệng lục mì lai công,\nhét nà hét rảy thuổn pi bươn,\nlục lan chứ công sình bố lùm,\nkíng pò thương mè thuổn tởi cần',
    translation: 'Cha mẹ nuôi con có nhiều công lao\nLàm ruộng, làm nương suốt năm tháng\nCon cái ghi ơn đừng quên lãng\nKính cha, thương mẹ trọn đời người.',
  },
  {
    original: 'Nặm lây pây vằn vằn bấu tẩng\nFja đán nằng lặng lẳng bố ngư\nKhẩu rừng xanh mây vờn đỉnh núi\nTiếng tính tẩu ngân vang đầu suối\nGọi gió ngàn về với bản mường...',
    translation: 'Nước suối chảy ngày ngày không dứt\nĐá núi nằm lặng lẽ chẳng ngừng\nVào rừng xanh mây vờn đỉnh núi\nTiếng đàn tính ngân vang đầu suối\nGọi gió ngàn về với bản mường...',
  },
  {
    original: 'Bươn chiêng slíp hả pây lồng tồng\nCầu trời hẩu phạ đắc mưa phong\nĐăm nà hẩu đắc khẩu đầy bồ\nLiếng mu liếng cày đầy đảy cốc\nBản mường sống yên vui sướng nọi...',
    translation: 'Tháng Giêng rằm tới hội xuống đồng\nCầu trời ban cho mưa thuận gió hòa\nCấy ruộng cho được lúa đầy bồ\nNuôi lợn nuôi gà đầy dưới gầm sàn\nBản mường sống yên vui, hạnh phúc...',
  },
]

function ThenLyrics() {
  return (
    <article className="card card--padded lyrics-card">
      <h3><ArticleTitleLink slug="loi-then-duoc-ghi-lai-bang-gi">Cách viết, đọc và giải nghĩa</ArticleTitleLink></h3>
      <div className="lyrics-columns">
        <div className="lyrics-heading">
          <h4>Lời Then gốc / Phiên âm</h4>
          <p className="muted">Lời Then được ghi bằng chữ Nôm Tày, Nôm Nùng hoặc chữ Thái cổ. Phiên âm Latinh giúp người đọc nhận diện cách phát âm.</p>
        </div>
        <div className="lyrics-heading">
          <h4>Giải mã / Dịch nghĩa</h4>
          <p className="muted">Bản dịch tiếng Việt phổ thông giúp người đọc hiểu câu chuyện, lời cầu khấn và ý nghĩa của từng đoạn Then.</p>
        </div>
        {verses.map(({ original, translation }) => (
          <Fragment key={original}>
            <p className="lyrics-verse">{original}</p>
            <p className="lyrics-verse">{translation}</p>
          </Fragment>
        ))}
      </div>
      <div className="article-link-row"><ArticleLink slug="loi-then-duoc-ghi-lai-bang-gi">Lời Then được ghi lại bằng gì? →</ArticleLink></div>
    </article>
  )
}

function LuteDiagram() {
  return (
    <article className="card card--padded">
      <h3><ArticleTitleLink slug="cau-tao-dan-tinh-tau">Cấu tạo đàn tính tẩu</ArticleTitleLink></h3>
      <div className="lute-diagram">
        <img className="lute-illustration" src={artwork.lute} alt="Minh họa cây đàn tính tẩu" width="1045" height="1657" loading="lazy" />
        {luteParts.map((parts, index) => (
          <ul key={index} className={`lute-labels lute-labels--${index === 0 ? 'left' : 'right'}`}>
            {parts.map((label) => <li key={label}><span className="lute-label">{label}</span></li>)}
          </ul>
        ))}
      </div>
      <div className="lute-audio"><AudioPlayer label="Tiếng đàn tính" src={audio.instrumental} /></div>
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
      <PageHeading title="Nghe Then" titleLines={['Nghe', 'Then']} description="Lắng nghe lời Then, tìm hiểu tiếng đàn tính và nhạc cụ truyền thống." illustration={artwork.lute} sound={audio.theme}>
        <AudioPlayer label="Trình phát nhạc Then và đàn tính" src={audio.theme} />
      </PageHeading>

      <Section id="loi-then" number="1" title="Lời Then · Thơ ca và truyền thuyết">
        <div className="split-layout lyrics-layout">
          <AudioPlayer label="Nghe lời Then" src={audio.lyrics} />
          <ThenLyrics />
        </div>
        <div className="cluster">
          <h3>Các thể loại thơ</h3>
          <div className="tile-grid tile-grid--two verse-media">
            <div>
              <AudioPlayer label="Thơ để hát" description="Lời khấn, cầu an, chúc phúc" src={audio.sungVerse} />
              <div className="article-link-row"><ArticleLink slug="loi-then-tho-ca-va-ke-chuyen" anchor="the-tho">Tìm hiểu thể thơ →</ArticleLink></div>
            </div>
            <div>
              <AudioPlayer label="Thơ để kể chuyện" description="Sử thi, trường ca Then cổ" src={audio.narratedVerse} />
              <div className="article-link-row"><ArticleLink slug="loi-then-tho-ca-va-ke-chuyen" anchor="truong-ca">Tìm hiểu trường ca Then →</ArticleLink></div>
            </div>
          </div>
          <ArticleTeaser slug="loi-then-tho-ca-va-ke-chuyen" />
        </div>
      </Section>

      <Section id="dan-tinh-va-nhac-cu" number="2" title="Đàn tính và nhạc cụ truyền thống" tone="blue">
        <LuteDiagram />
        <div className="tile-grid tile-grid--two instrument-cards cluster">
          <article className="card card--padded">
            <h3><ArticleTitleLink slug="su-tich-cay-dan-tinh">Sự tích cây đàn tính</ArticleTitleLink></h3>
            <div className="tile-grid tile-grid--two instrument-media">
              <AudioPlayer label="Lời kể sự tích" src={audio.luteStory} />
              <PhotoGallery photos={nghePhotos.story} label="Ảnh sự tích cây đàn tính" className="photo-gallery--card photo-gallery--crop" previewCount={1} articleSlug="su-tich-cay-dan-tinh" />
            </div>
          </article>
          <article className="card card--padded">
            <h3><ArticleTitleLink slug="xoc-nhac-va-quat">Xóc nhạc và quạt</ArticleTitleLink></h3>
            <div className="tile-grid tile-grid--two instrument-media">
              <PhotoGallery photos={nghePhotos.percussion} label="Ảnh xóc nhạc và quạt" className="photo-gallery--card photo-gallery--crop" previewCount={1} articleSlug="xoc-nhac-va-quat" />
              <AudioPlayer label="Âm thanh nhạc cụ" src={audio.percussion} />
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
        <div className="tile-grid tile-grid--two video-grid cluster">
          {[video.chau, video.sluong].map((clip) => (
            <article className="card card--padded" key={clip.label}>
              <h3>{clip.label}</h3>
              <VideoPlayer {...clip} />
            </article>
          ))}
        </div>
        <div className="media-links">
          <ArticleLink slug="mua-chau-va-mua-sluong" anchor="video-mua-chau" className="button button--secondary">Tư liệu video Múa Chầu</ArticleLink>
          <ArticleLink slug="mua-chau-va-mua-sluong" anchor="video-mua-sluong" className="button button--secondary">Tư liệu video Múa Sluông</ArticleLink>
        </div>
      </Section>

      <JourneyLinks items={[
        { to: '/gap-then', label: 'Gặp Then →', secondary: false },
        { to: '/cung-then-luu-thanh#talkshow-va-trai-nghiem', label: 'Tham gia talkshow và hoạt động', secondary: true },
      ]} />
    </>
  )
}
