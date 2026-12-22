import ArticleLink, { ArticleTitleLink } from '../components/ArticleLink.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import PressCoverage from '../components/PressCoverage.jsx'
import { JourneyLinks, MediaCard, PageHeading, Section, VideoPlayer } from '../components/Wireframe.jsx'
import { artwork } from '../artwork.js'
import { video } from '../media.js'
import { getArticle } from '../content/articles.js'

const sections = [
  { id: 'talkshow-va-trai-nghiem', title: 'Talkshow và trải nghiệm', number: '01' },
  { id: 'lan-toa', title: 'Lan tỏa', number: '02' },
]

const sectionLinks = [...sections, { id: 'bao-chi', title: 'Báo chí & truyền thông' }]

const recap = getArticle('recap-talkshow-then-mach-luu-thanh')
const guestArticle = getArticle('goc-nhin-tu-nguoi-trong-cuoc')
const performance = getArticle('then-len-song-tich-tich-tinh-tang')
const preservation = getArticle('ban-do-bao-ton-hat-then-dan-tinh')
const youth = getArticle('nguoi-tre-tiep-noi-nhip-dan-tinh')

const guests = [
  { name: 'PGS, TS Phạm Ngọc Trung', description: 'Sáng tạo bắt nguồn từ sự am hiểu Then cổ.', anchor: 'pham-ngoc-trung' },
  { name: 'Nghệ nhân Hoàng Văn Tâm', description: 'Lan tỏa Then trên nền tảng số gắn với người giữ nghề.', anchor: 'hoang-van-tam' },
  { name: 'Chị Lăng Thùy Linh', description: 'Lan tỏa đi kèm trách nhiệm về độ chính xác.', anchor: 'lang-thuy-linh' },
]

const projects = [
  { title: 'Câu lạc bộ cơ sở', description: 'Gìn giữ và trao truyền Then trong cộng đồng.', anchor: 'clb-co-so', photo: preservation.photos[0] },
  { title: 'Học đường và sân khấu', description: 'Đưa Then vào giảng dạy và biểu diễn.', anchor: 'hoc-duong-va-san-khau', photo: preservation.photos[1] },
  { title: 'Dự án sinh viên', description: 'Người trẻ kể chuyện di sản qua những hoạt động trải nghiệm.', anchor: 'du-an-sinh-vien', photo: youth.photos[0] },
]

export default function CungThenPage() {
  return (
    <>
      <PageHeading title="Cùng Then Lưu Thanh" titleLines={['Cùng Then', 'Lưu Thanh']} description="Từ những cuộc trò chuyện đến cách người trẻ lan tỏa Then." illustration={artwork.thai} sections={sectionLinks} />

      <Section {...sections[0]}>
        <article className="talkshow-recap">
          <PhotoGallery photos={recap.photos} label="Ảnh talkshow Then Mạch Lưu Thanh" className="photo-gallery--card talkshow-feature-image" previewCount={1} articleSlug={recap.slug} />
          <div className="featured-article-copy">
            <h3><ArticleTitleLink slug={recap.slug} /></h3>
            <p className="muted">{recap.summary}</p>
            <ArticleLink slug={recap.slug} className="button">Đọc recap talkshow →</ArticleLink>
          </div>
          <VideoPlayer {...video.recap} />
        </article>
        <div className="cluster">
          <h3>Khách mời và những chia sẻ</h3>
          <div className="tile-grid tile-grid--three guest-articles">
            {guests.map(({ name, description, anchor }, index) => (
              <article className="card guest-article-card" key={anchor}>
                <PhotoGallery photos={[guestArticle.photos[index]]} label={`Ảnh ${name}`} className="photo-gallery--card" articleSlug={guestArticle.slug} articleAnchor={anchor} />
                <h4><ArticleTitleLink slug={guestArticle.slug} anchor={anchor}>{name}</ArticleTitleLink></h4>
                <p className="muted">{description}</p>
                <ArticleLink slug={guestArticle.slug} anchor={anchor}>Đọc chia sẻ →</ArticleLink>
              </article>
            ))}
          </div>
          <div className="article-link-row"><ArticleLink slug={guestArticle.slug}>{guestArticle.title} →</ArticleLink></div>
        </div>
      </Section>

      <Section {...sections[1]} tone="blue">
        <article className="card card--padded feature-card">
          <PhotoGallery photos={[performance.photos[1]]} label="Ảnh tiết mục Tích Tịch Tình Tang" className="article-feature-image" articleSlug={performance.slug} />
          <div className="featured-article-copy">
            <h3><ArticleTitleLink slug={performance.slug} /></h3>
            <p className="muted">{performance.summary}</p>
            <ArticleLink slug={performance.slug} className="button">Đọc bài viết →</ArticleLink>
          </div>
        </article>
        <div className="cluster"><VideoPlayer {...video.television} /></div>
        <div className="cluster">
          <h3>Những dự án, mô hình Then đã có</h3>
          <div className="tile-grid tile-grid--three project-articles">
            {projects.map(({ title, description, anchor, photo }) => (
              <MediaCard key={anchor} title={<ArticleTitleLink slug={preservation.slug} anchor={anchor}>{title}</ArticleTitleLink>} description={description} media={
                <PhotoGallery photos={[photo]} label={`Ảnh ${title}`} className="photo-gallery--card photo-gallery--crop" articleSlug={preservation.slug} articleAnchor={anchor} />
              } />
            ))}
          </div>
          <div className="article-link-row"><ArticleLink slug={preservation.slug}>Khám phá bản đồ bảo tồn Hát Then - Đàn Tính →</ArticleLink></div>
        </div>
        <article className="card card--padded feature-card feature-card--reverse cluster">
          <div className="featured-article-copy">
            <h3><ArticleTitleLink slug={youth.slug} /></h3>
            <p className="muted">{youth.summary}</p>
            <ArticleLink slug={youth.slug} className="button">Đọc câu chuyện →</ArticleLink>
          </div>
          <PhotoGallery photos={youth.photos} label="Ảnh người trẻ tiếp nối Then" className="article-feature-image" previewCount={1} articleSlug={youth.slug} />
        </article>
        <PressCoverage />
      </Section>

      <JourneyLinks items={[
        { to: '/gap-then', label: '← Gặp Then' },
        { to: '/#lien-he', label: 'Liên hệ →' },
      ]} />
    </>
  )
}
