const assets = import.meta.glob('./assets/then-photos/*.webp', { eager: true, query: '?url', import: 'default' })

export function photo(file, alt, source, credit) {
  return { src: assets[`./assets/then-photos/${file}.webp`], alt, source, credit }
}

export const hieuPhotos = {
  definition: [
    photo("nguoi-thuc-hanh-then", "Nghệ nhân hát Then và gảy đàn tính trong không gian cộng đồng", "https://cdn.baovanhoa.vn/w3840/uploaded/images/2026/10/13/01a13379-8ad2-721f-a392-57ddbb113536.jpg", "Báo Văn hóa"),
    photo("xoc-nhac-trong-nghi-le", "Chùm xóc nhạc trong một cuộc Then nghi lễ", "https://imagevietnam.vnanet.vn/Upload/2020/2/7/07022020153123488-14_resize.jpg", "Báo Ảnh Việt Nam"),
  ],
  communities: [
    photo("then-tay-nung-dong-bac", "Nhóm thực hành Then của người Tày, Nùng ở Đông Bắc", "https://bcp.cdnchinhphu.vn/334894974524682240/2025/1/13/2-17367610618161707860273.jpg", "Báo Điện tử Chính phủ"),
    photo("le-hoi-then-kin-pang", "Lễ hội Then Kin Pang của đồng bào Thái trắng ở Tây Bắc", "https://baovanhoa.vn/then-kin-pang-net-van-hoa-dac-sac-cua-nguoi-thai-84046.html", "Báo Văn hóa"),
    photo("lau-then-lang-son", "Không gian thực hành Lẩu Then ở Lạng Sơn", "https://vietnam.vnanet.vn/english/tin-tuc/the-unique-ritual-of-lau-then-275351.html", "Báo Ảnh Việt Nam"),
    photo("truyen-day-then-tan-an", "Nghệ nhân Hà Thị Chỉnh truyền dạy đàn tính cho thành viên nhỏ tuổi ở Tân An", "https://scov.gov.vn/upload/2005660/20210923/d2cf100a116ef2f650375f193c850e3320200406104323_bs_hat-then-_3_.jpg", "Trịnh Bộ"),
  ],
  unesco: [
    photo("ghi-danh-unesco", "Đoàn Việt Nam tại kỳ họp UNESCO ghi danh Thực hành Then", "https://toquoc.mediacdn.vn/2019/12/13/doan-1-15761895886412098989509.jpg", "Cục Di sản văn hóa"),
  ],
  ceremony: [
    photo("the-then-nghi-le", "Thẻ ảnh giới thiệu Then nghi lễ", "https://www.facebook.com/share/p/1cMjgzpnw5/"),
    photo("thuc-hanh-then-nghi-le", "Nghệ nhân mặc lễ phục, cầm đàn tính", "https://ttdn.vn/Uploads/Images/2023/10/26/3/nguoitay1.jpg", "VOV"),
    photo("nguoi-thuc-hanh-ben-ban-le", "Người thực hành Then cầm quạt bên không gian thờ", "https://www.facebook.com/share/p/1cMjgzpnw5/"),
    photo("phan-biet-hai-hinh-thuc-then", "Bìa bộ ảnh phân biệt hai hình thức Thực hành Then", "https://www.facebook.com/share/p/1cMjgzpnw5/"),
  ],
  stage: [
    photo("the-then-van-nghe", "Thẻ ảnh giới thiệu Then văn nghệ", "https://www.facebook.com/share/p/1cMjgzpnw5/"),
    photo("cau-then-viet-bac", "Trình diễn Câu Then Việt Bắc tại phố cổ Hà Nội", "https://scov.gov.vn/upload/2005660/20210923/a666e0b263330866a03af9ab4b2267d320200406%5C104108_bs_hat_then__2_.JPG", "Tất Sơn"),
    photo("trich-doan-then-tren-san-khau", "Nghệ nhân trình diễn trích đoạn Then trên sân khấu", "https://vstatic.vietnam.vn/vietnam/resource/IMAGE/2026/12/15/1797319991467_anh-8.jpeg"),
  ],
  rituals: [
    photo("then-cau-an", "Thẻ ảnh Then cầu an, còn gọi là Then kỳ yên ở một số nơi", "https://www.facebook.com/share/p/1CyiYPwDM2/"),
    photo("then-cau-mua", "Thẻ ảnh nghi lễ Then cầu mùa", "https://www.facebook.com/share/p/1CyiYPwDM2/"),
    photo("then-chua-benh", "Thẻ ảnh nghi lễ Then chữa bệnh", "https://www.facebook.com/share/p/1CyiYPwDM2/"),
    photo("then-cap-sac", "Thẻ ảnh Then cấp sắc và thăng sắc", "https://www.facebook.com/share/p/1CyiYPwDM2/"),
  ],
  ritualSeries: [
    photo("giai-ma-then-nghi-le-bia-trai", "Nửa trái bìa bộ ảnh Giải mã nghi lễ Then", "https://www.facebook.com/share/p/1CyiYPwDM2/"),
    photo("giai-ma-then-nghi-le-bia-phai", "Nửa phải bìa bộ ảnh Giải mã nghi lễ Then", "https://www.facebook.com/share/p/1CyiYPwDM2/"),
    photo("then-cau-tu", "Thẻ ảnh nghi lễ Then cầu tự", "https://www.facebook.com/share/p/1CyiYPwDM2/"),
  ],
  figures: [
    photo("nhan-vat-ngoc-hoang", "Thẻ nhân vật Ngọc Hoàng, người cai quản Mường Trời", "https://scontent.fhan5-8.fna.fbcdn.net/v/t39.30808-6/920912951_122124295329497297_2579384231383554109_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1365&ctp=s2048x1365&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=wI3fpJQBttkQ7kNvwFEalrX&_nc_oc=AdpDrelUUfjz0kD9IRz6qDri_z-UanJzF7HCU5LVMCMF_cBf3A-Euy1XqrW5Z5I_EIFvMzxwWdqcXAcI6fqcUTUR&_nc_zt=23&_nc_ht=scontent.fhan5-8.fna&_nc_gid=q9VxiQ0QwcdAl-hQyxDWVw&_nc_ss=7b3a8&oh=00_AQWjJUwo9HZZ_OuEuNkdWPrvO82RzAHMMQm5q8kRFFYVOg&oe=6B2D6EF2"),
    photo("nhan-vat-than-linh", "Thẻ các vị thần linh trong thế giới Then", "https://scontent.fhan5-2.fna.fbcdn.net/v/t39.30808-6/917285659_122124295485497297_9179549740129357617_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1365&ctp=s2048x1365&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=pI5nlqzl3vkQ7kNvwEKgA1D&_nc_oc=AdoihaX1l9mbIUsuB2bdc6wAfx3U-PAfAszrsNHM4Lkf1kvdPWxc8bkwM9x8r4Fad9pjXhav8kFGR7IKNGC_z4HT&_nc_zt=23&_nc_ht=scontent.fhan5-2.fna&_nc_gid=zvE9B1OlF9iNuJrbld_KYg&_nc_ss=7b3a8&oh=00_AQWgk71wPW1rv873yw0JfmiOJL40b762kWzQhk1dP9v9GA&oe=6B2D8C31"),
    photo("nhan-vat-doan-am-binh", "Thẻ đoàn âm binh trong hành trình Then", "https://scontent.fhan5-10.fna.fbcdn.net/v/t39.30808-6/915927472_122124295527497297_5654991033499916546_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1365&ctp=s2048x1365&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=Owneu-gU56QQ7kNvwEzB5JL&_nc_oc=Ador4TYD0eU8EwegnZLKLvAvlNkrW4FcoqFlDHl4fDE8k5L-9-2u9LHAgmiDXzGcfeL0BETHeR2EXuFcCMKFl0_r&_nc_zt=23&_nc_ht=scontent.fhan5-10.fna&_nc_gid=df6n4NLN4_IWvRaJazu5QQ&_nc_ss=7b3a8&oh=00_AQUpWwBNakpqkPFkzcyqze-8U6FlhEvzY8gS0Hw7BVJplA&oe=6B2D87A4"),
  ],
  figuresCover: [
    photo("bia-the-gioi-nhan-vat", "Bìa bộ ảnh Khám phá thế giới nhân vật trong hát Then", "https://scontent.fhan5-2.fna.fbcdn.net/v/t39.30808-6/922636135_122124295203497297_1405825177041244399_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=saagwX-BBzEQ7kNvwHkWTFJ&_nc_oc=AdqlMrYTUX08gCKk4AcCW4jvFNEusdecXgpLRYUpYHEHH7tYiwschsfrJBkMfU48NydknTci_eeLFQ1KD6XaJ6yu&_nc_zt=23&_nc_ht=scontent.fhan5-2.fna&_nc_gid=fTbbiMfGfgXJno4FItMNcQ&_nc_ss=7b3a8&oh=00_AQUiANM921kzknaWJ8gptm3KkciLAh8manxLYVzZvpydPA&oe=6B2D9396"),
  ],
  journeyOverview: [
    photo("hanh-trinh-muong-troi-nghi-le", "Hai người thực hành Then trong không gian lễ", "https://danviet.ex-cdn.com/files/f1/296231569849192448/2021/5/12/su-phu-16208150967041162593156.jpg"),
    photo("hanh-trinh-muong-dat", "Thực hành Then trong nhà, có người hát và người gảy đàn", "https://dsvh.gov.vn/ckfinder/userfiles/images/Thuc%20hanh%20Then%20tro%20thanh%20DSVH%20PVT%20dai%20dien%20cua%20nhan%20loai%203.jpg"),
  ],
  journeyStages: [
    photo("hanh-trinh-khoi-hanh", "Chuẩn bị lễ vật và trình báo trước khi khởi hành", "https://danviet.ex-cdn.com/files/f1/296231569849192448/2021/5/9/pb240107-1620550267454883726711.jpg"),
    photo("dieu-then-muong-troi", "Nhóm biểu diễn điệu Then Mường Trời", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGI8QCYglElIRvIEoYNEx-J-24D5gYVtQXr9MfA8wQo26P0zoSIC_EWfI&s=10"),
    photo("hanh-trinh-dang-le", "Thầy Then dâng lễ trong không gian nghi lễ", "https://tapchinuoc.qltns.mediacdn.vn/428507764633956352/2022/5/18/1-16528427030461200420.jpg"),
    photo("hanh-trinh-hoi-huong", "Đội hát Then và đàn tính biểu diễn trước thác nước", "https://suckhoeviet.org.vn/stores/news_dataimages/vananh/102023/19/14/6-mang-non-35774513120231014225204995586020231019140235.0291240.jpg"),
  ],
  faqBelief: [
    photo("faq-dien-xuong-then", "Người thực hành Then cùng các nghệ nhân trên sân khấu", "https://docs.google.com/document/d/1ThNb4SQ7PXoCCh-cbTmGA_zWZH7fmEBw0vNPKYACy4o/edit?tab=t.0"),
    photo("faq-dao-cu-nghi-le", "Các nghệ nhân hát và chơi nhạc cụ trong lễ phục", "https://icdn.dantri.com.vn/thumb_w/960/2017/hat-then-2-1490580802864.jpg"),
    photo("faq-dang-le", "Tái hiện không gian dâng lễ trong Then", "https://scov.gov.vn/upload/2005660/20210923/c230a0e56d91fdc39fe95d46d07e63f2104108_bs_hat_then__2_.JPG"),
    photo("faq-nghi-le-then", "Các nghệ nhân trình hiện nghi lễ Then", "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/9/2/1088203/Z3677913247142_C6390.jpg"),
    photo("faq-lau-then", "Thầy Then gảy đàn trong nghi lễ Lẩu Then", "https://vov2.vov.vn/sites/default/files/styles/large/public/2023-01/lau_then.jpg"),
    photo("faq-nghe-nhan-dan-tinh", "Người thực hành Then cầm đàn tính ngoài trời", "https://www.hoilhpn.org.vn/documents/1809139/0/CLB+hatthen+Tnguyen+1.jpg/9a217b39-4407-4539-8728-a7f5bf991bc1"),
  ],
  faqAge: [
    photo("faq-truyen-day-tre", "Nghệ nhân hướng dẫn một em nhỏ chơi đàn tính", "https://media.vov.vn/sites/default/files/styles/large_watermark/public/2026-04/hat_then_5.jpg", "VOV"),
    photo("faq-then-truong-hoc", "Tiết mục đàn tính và hát Then tại trường học", "https://file3.qdnd.vn/data/images/0/2025/01/04/upload_2201/tr6.jpg?dpi=150&quality=100&w=870", "Quân đội Nhân dân"),
    photo("faq-then-mang-xa-hoi", "Ảnh chụp các video hát Then trên mạng xã hội", "https://docs.google.com/document/d/1FsHNWpDCpA4DtRE7kN6By31ZaXrwMNG0rx4H8p3lXtM/edit?tab=t.0"),
    photo("faq-trai-nghiem-gieo-then", "Buổi trải nghiệm Theo dấu Then của nhóm Gieo Then", "https://cdn.nhandan.vn/images/VqveYOmkEU50nmhuEsPJeK3oDs-G97c5Yxr5w2aItHMLzo71SVXHakgg_odlo2SvxuIXwgYD_XOCAkaOSvI3N1gAn4rD9nk5Sga8xdg5snociUAck8LpH86hqQjoDf5j/939721108-122115929631525139-5570620670874401780-n-6926.jpg.avif", "Gieo Then"),
    photo("faq-then-san-khau-can", "Nghệ sĩ trẻ biểu diễn với đàn tính trên sân khấu", "https://bazaarvietnam.vn/wp-content/uploads/2026/09/bzvn-hoang-dung-chong-gai-lien-minh-tich-tich-tinh-tang-5.jpg", "Harper’s Bazaar Việt Nam"),
    photo("faq-then-san-khau-toan-canh", "Toàn cảnh tiết mục âm nhạc đương đại có đàn tính", "https://bazaarvietnam.vn/wp-content/uploads/2026/09/bzvn-hoang-dung-chong-gai-lien-minh-tich-tich-tinh-tang-1.jpg", "Harper’s Bazaar Việt Nam"),
  ],
  faqPractice: [
    photo("faq-thay-then-le-phuc", "Thầy Then trong lễ phục và mũ nghi lễ", "https://media.vov.vn/sites/default/files/styles/large_watermark/public/2023-10/mu_cua_nghe_nhan_co_15_dai_lua_tuong_trung_cho_15_bac_ma_thay_then_da_dat_toi.jpg", "VOV"),
    photo("faq-sach-nom-tay", "Nghệ nhân Đỗ Trung Huyền và bộ sách cổ chữ Nôm Tày", "https://cdn.baotuyenquang.com.vn/w2000/4028eaa4679b32c401679c0c74382a7e/072026/1782778676_mg_9898_20260703233457.jpg", "Báo Tuyên Quang"),
    photo("faq-khong-gian-thuc-hanh", "Không gian thực hành Then với thầy Then và gia chủ", "https://cdn.daidoanket.vn/w1200/uploaded/images/2026/04/18/f27ef6c3-4cda-4065-b4fc-60d87e8f58ce.jpg.avif", "Đại đoàn kết"),
    photo("faq-lau-then-cap-sac", "Người học và các thầy Then trong nghi lễ Lẩu Then", "https://cdn.daidoanket.vn/w1200/uploaded/images/2025/09/08/dd4950ba-5489-4582-8134-3dcda82e8876.jpg", "Đại đoàn kết"),
  ],
}

export const nghePhotos = {
  lyrics: [
    photo("loi-then-chu-nom", "Văn bản chữ Nôm ghi chép lời Then trên giấy bản", "https://media.baocaobang.vn/upload/image/201408/medium/13071_chunom.JPG"),
    photo("faq-lau-then", "Thầy Then gảy đàn và hát lời Then truyền khẩu trong nghi lễ", "https://vov2.vov.vn/sites/default/files/styles/large/public/2023-01/lau_then.jpg"),
    photo("sach-hat-then", "Sách Hát Then các dân tộc Tày, Nùng, Thái Việt Nam", "https://photo.znews.vn/w1210/Uploaded/mdf_fedrei/2020_10_02/sachhay1_zing.jpg"),
    photo("minh-hoa-so-hoa-tu-lieu", "Hình minh họa việc số hóa và lưu trữ tư liệu", "https://image.luatvietnam.vn/uploaded/twebp/images/original/2023/12/12/so-hoa-la-gi_1212152622.png"),
  ],
  story: [
    photo("su-tich-che-tac-dan-tinh", "Nghệ nhân và những bầu đàn tính đang được chế tác", "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/1/24/1141055/IMG_3740-1.JPG"),
    photo("su-tich-dan-tinh-hai-day", "Nghệ nhân cộng đồng Tày cùng đàn tính", "https://bcp.cdnchinhphu.vn/334894974524682240/2025/1/13/2-17367610618161707860273.jpg"),
    photo("su-tich-dan-tinh-nguoi-thai", "Tiếng đàn tính trong sinh hoạt của người Thái", "https://media.tapchimythuat.vn/2025/12/image-3.jpg"),
  ],
  lute: [
    photo("cau-tao-bau-va-mat-dan", "Cận cảnh bầu vang và mặt gỗ của đàn tính", "https://i.ex-cdn.com/nongnghiepmoitruong.vn/files/content/2026/03/28/img_2650-1-194236_475-203501.jpg"),
    photo("cau-tao-can-dan", "Nghệ nhân cầm đàn tính để thấy chiều dài của cần đàn", "https://media-cdn-v2.laodong.vn/storage/newsportal/2023/10/7/1251333/Hat-Then-429-03.jpg"),
    photo("cau-tao-chot-dan", "Cận cảnh đầu cần và các chốt lên dây đàn tính", "https://phongvans.com/?attachment_id=33305"),
    photo("cau-tao-day-dan", "Đàn tính nhìn từ mặt bầu, với dây đàn và ngựa đàn", "https://product.hstatic.net/200000903353/product/5_9734cb764a22418c92c22d95d63f9d70_master.jpg"),
    photo("cau-tao-tua-chi", "Nghệ nhân chơi đàn tính có tua chỉ màu trang trí", "https://cdnphoto.dantri.com.vn/qxR9n9XTZQzY4QsWj_Ugz6-SCm8=/thumb_w/1020/2022/11/19/doc-dao-cach-che-tac-dan-tinh-tu-qua-bau-cua-nguoi-tay-o-cao-bang-2docx-1668827568147.png"),
  ],
  percussion: [
    photo("chum-xoc-nhac", "Cận cảnh chùm xóc nhạc bằng kim loại", "https://i.ex-cdn.com/nongnghiepmoitruong.vn/files/content/2026/10/21/1792430549604_2999997443478331572_2999997443478331572_8b0cd9bda89e2daad9ccd86ae2444b1b-080550_660-111751.jpg"),
    photo("quat-nan-trong-mua-chau", "Đội múa Chầu cầm quạt nan màu đỏ và trắng", "https://media-cdn-v2.laodong.vn/storage/newsportal/2024/11/17/1422827/Dieu-12_11Zon.jpg"),
    photo("nghe-nhan-mua-quat-va-hat-then", "Nghệ nhân kết hợp múa quạt và đàn tính trong diễn xướng Then", "https://beemedic.vn/wp-content/uploads/2025/08/hat-then3.jpg"),
  ],
  dance: [
    photo("the-mua-chau", "Thẻ ảnh giới thiệu múa Chầu", "https://www.facebook.com/share/p/1ADS27gW9t/"),
    photo("the-mua-sluong", "Thẻ ảnh giới thiệu múa Sluông", "https://www.facebook.com/share/p/1ADS27gW9t/"),
    photo("dao-cu-trong-mua-then", "Quạt hồng trong một tiết mục diễn xướng Then", "https://cdn.baovanhoa.vn/w1600/uploaded/images/2026/10/15/01a13ec0-729b-7175-acd2-599b42daf704.jpg.avif", "Báo Văn hóa"),
    photo("mua-chau-xu-lang", "Nghệ nhân cầm đàn tính trong đoàn trình diễn múa Chầu xứ Lạng", "https://nhandan.vn/anh-dac-sac-dieu-mua-chau-then-xu-lang-post1005065.html", "Quốc Đạt, Báo Nhân Dân"),
    photo("doan-trinh-dien-mua-chau", "Đoàn trình diễn múa Chầu trên đường phố", "https://nhandan.vn/anh-dac-sac-dieu-mua-chau-then-xu-lang-post1005065.html", "Quốc Đạt, Báo Nhân Dân"),
    photo("mua-chau-the-he-tre", "Người trẻ tham gia trình diễn múa Chầu Then", "https://nhandan.vn/anh-dac-sac-dieu-mua-chau-then-xu-lang-post1005065.html", "Quốc Đạt, Báo Nhân Dân"),
    photo("trinh-dien-mua-sluong", "Đội hình trình diễn múa Sluông ngoài trời", "https://cdn-i.vtcnews.vn/resize/th/upload/2026/11/24/t1-16165037.jpg", "VTC News"),
  ],
  costumes: [
    photo("trang-phuc-nu-tay", "Trang phục truyền thống nữ Tày với áo chàm và trang sức bạc", "https://media.baocaobang.vn/upload/image/202504/medium/135381_trang_phuc_phu_nu_dan_toc_tay_16553609.jpg"),
    photo("trang-phuc-nam-tay", "Trang phục truyền thống người Tày, có áo chàm cổ đứng của nam giới", "https://onoff.vn/blog/wp-content/uploads/2026/08/trang-phuc-dan-toc-tay-2.jpg"),
    photo("trang-phuc-nu-nung", "Trang phục nữ Nùng với áo chàm phối vải và khăn đội đầu", "https://onoff.vn/blog/wp-content/uploads/2026/09/khai-quat-ve-trang-phuc-dan-toc-nung.jpg"),
    photo("trang-phuc-nam-nung", "Trang phục nam Nùng sắc chàm", "https://onoff.vn/blog/wp-content/uploads/2026/09/ao-dan-toc-nung-nam.jpg"),
    photo("trang-phuc-nu-thai", "Trang phục nữ Thái với áo cóm và khăn Piêu", "https://canifa.com/blog/wp-content/uploads/2026/04/trang-phuc-dan-toc-thai.jpg"),
    photo("trang-phuc-nam-nu-thai", "Trang phục nam và nữ Thái với họa tiết thổ cẩm", "https://canifa.com/blog/wp-content/uploads/2026/04/trang-phuc-dan-toc-thai-tai-viet-nam.jpg"),
  ],
}
