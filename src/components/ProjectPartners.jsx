import techz from '../../design/sponsor/11. Trang tin TechZ.svg'

const logos = import.meta.glob('../assets/partners/*.webp', { eager: true, query: '?url', import: 'default' })

const groups = [
  {
    title: 'Bảo trợ chuyên môn / tổ chức',
    partners: [['Sở Văn hóa, Thể thao và Du lịch tỉnh Lạng Sơn', 'so-vhttdl-lang-son']],
  },
  {
    title: 'Nhà tài trợ',
    partners: [
      ['Logo nhà tài trợ hình kính', 'nha-tai-tro-kinh'],
      ['Logo nhà tài trợ màu hồng', 'nha-tai-tro-ha'],
      ['Công ty CP Phát triển Truyền thông và Truyền hình Việt Nam', 'truyen-thong-va-truyen-hinh-viet-nam', true],
      ['PVcomBank', 'pvcombank'],
    ],
  },
  {
    title: 'Bảo trợ truyền thông',
    partners: [
      ['Tạp chí điện tử Sức Khỏe Trẻ Em', 'suc-khoe-tre-em'], ['Gia Đình Mới', 'gia-dinh-moi'],
      ['Tạp chí Đồng Hành Việt', 'dong-hanh-viet'], ['Sở hữu Trí tuệ và Sáng tạo', 'so-huu-tri-tue'],
      ['Tạp chí Phổ biến và Tham vấn Pháp luật Việt Nam', 'pho-bien-phap-luat'], ['Việt Báo', 'viet-bao'],
      ['Truyền thông trẻ', 'truyen-thong-tre'], ['Giải Trí Văn Hóa', 'giai-tri-van-hoa'],
      ['Tinh hoa văn hóa', 'tinh-hoa-van-hoa'], ['9Fashion Magazine', '9fashion'], ['TechZ', 'techz'],
      ['Diễn đàn Tiếng nói Khởi nghiệp Quốc gia', 'national-times-of-entrepreneurship'],
      ['The Best in Viet Nam', 'the-best-in-vietnam'], ['54dantoc.vn', '54-dan-toc'],
      ['Đặc san Báo chí Trẻ', 'bao-chi-tre'], ['Sinh Viên Plus', 'sinh-vien-plus'],
      ['Cộng đồng Doanh nghiệp Việt Nam', 'vbc'], ['ORLÉVA', 'orleva'],
      ['Pháp Luật Chính Sách', 'phap-luat-chinh-sach'], ['Tạp chí Đồ uống Việt Nam', 'do-uong-viet-nam'],
    ],
  },
  {
    title: 'Hỗ trợ truyền thông / Cộng tác báo chí',
    partners: [
      ['Tạp chí Du lịch Việt Nam', 'vietnam-travel'],
      ['Báo Đại biểu Nhân dân'], ['Báo Dân Việt'], ['Tạp chí Văn hóa Nghệ thuật'],
    ],
  },
]

export default function ProjectPartners() {
  return (
    <div className="cluster project-partners">
      <h3>Đơn vị đồng hành</h3>
      {groups.map(({ title, partners }) => (
        <div className="partner-group" key={title}>
          <h4>{title}</h4>
          <ul className="partner-grid">
            {partners.map(([name, file, wide]) => {
              const src = file === 'techz' ? techz : logos[`../assets/partners/${file}.webp`]
              return (
                <li className={`card partner-item${wide ? ' partner-item--wide' : ''}`} key={name}>
                  {src ? <img src={src} alt={name} loading="lazy" decoding="async" /> : <span>{name}</span>}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
