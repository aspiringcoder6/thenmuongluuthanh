import instrumental from '../design/AUDIO/Hero Section/Nghe tiếng đàn tính.mp3'
import theme from '../design/AUDIO/Hero Section/Nhạc nền then_ đàn tính.mp3'
import introduction from '../design/AUDIO/Hiểu then/Lời mở đầu của thầy then.mp3'
import luteStory from '../design/AUDIO/Nghe then/Lời kể sự tích.mp3'
import lyrics from '../design/AUDIO/Nghe then/Nghe lời then.mp3'
import sungVerse from '../design/AUDIO/Nghe then/Thơ để hát.mp3'
import narratedVerse from '../design/AUDIO/Nghe then/Thơ để kể chuyện.mp3'
import percussion from '../design/AUDIO/Nghe then/Xóc nhạc và quạt (Âm thanh nhạc cụ).mp3'
import stage from './assets/media/bieu-dien-then.mp4'
import stagePoster from './assets/media/bieu-dien-then.webp'
import chauDance from './assets/media/mua-chau.mp4'
import chauPoster from './assets/media/mua-chau.webp'
import sluongDance from './assets/media/mua-sluong.mp4'
import sluongPoster from './assets/media/mua-sluong.webp'
import recap from './assets/media/recap-talkshow.mp4'
import recapPoster from './assets/media/recap-talkshow.webp'
import television from './assets/media/then-len-song.mp4'
import televisionPoster from './assets/media/then-len-song.webp'

export const audio = { instrumental, theme, introduction, luteStory, lyrics, sungVerse, narratedVerse, percussion }

export const video = {
  stage: { src: stage, poster: stagePoster, label: 'Biểu diễn Then' },
  chau: { src: chauDance, poster: chauPoster, label: 'Múa Chầu' },
  sluong: { src: sluongDance, poster: sluongPoster, label: 'Múa Sluông' },
  recap: { src: recap, poster: recapPoster, label: 'Video recap talkshow Then Mạch Lưu Thanh' },
  television: { src: television, poster: televisionPoster, label: 'Then lên sóng truyền hình' },
}
