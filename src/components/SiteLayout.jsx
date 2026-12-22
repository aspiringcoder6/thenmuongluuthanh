import { useLayoutEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import AmbientBackdrop from './AmbientBackdrop.jsx'
import { siteLinks, siteName, topicLinks } from '../site.js'
import { artwork } from '../artwork.js'
import { getArticleFromPath } from '../content/articles.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'

function Brand({ onClick }) {
  return (
    <Link className="brand" to="/" aria-label={`${siteName} — Trang chủ`} onClick={onClick}>
      <img src={artwork.horizontalLogo} alt="" width="5487" height="866" />
    </Link>
  )
}

function SiteHeader() {
  const { pathname, hash } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const currentPath = pathname.replace(/\/+$/, '') || '/'
  const sectionLink = siteLinks.find(({ to }) => to === `${currentPath}${hash}`)
  const article = getArticleFromPath(currentPath)
  const activeLink = article ? `/${article.category}` : sectionLink?.to ?? currentPath

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="skip-link" to={`${pathname}#noi-dung`}>Đến nội dung chính</Link>
        <Brand onClick={() => setMenuOpen(false)} />
        <nav id="site-nav" className="site-nav" data-open={menuOpen} aria-label="Điều hướng chính">
          {siteLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              aria-current={activeLink === to ? (to.includes('#') ? 'location' : 'page') : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          <input type="search" aria-label="Tìm kiếm" placeholder="Tìm kiếm…" disabled />
          <span className="language">VI <span aria-hidden="true">/</span> <button type="button" lang="en" aria-label="English" disabled>EN</button></span>
        </div>
        <button
          type="button"
          className="menu-toggle"
          aria-controls="site-nav"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="menu-icon" aria-hidden="true" />
          {menuOpen ? 'Đóng menu' : 'Menu'}
        </button>
      </div>
    </header>
  )
}

function SiteFooter() {
  function goToTop() {
    document.getElementById('noi-dung').focus({ preventScroll: true })
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  return (
    <footer className="site-footer">
      <AmbientBackdrop subtle />
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <Link className="footer-meta" to="/#lien-he">Liên hệ / Đồng hành</Link>
            <p className="footer-meta">Email · Hotline · Mạng xã hội</p>
          </div>
          <nav aria-label="Điều hướng cuối trang">
            <h2>Điều hướng</h2>
            <ul className="footer-links">
              {siteLinks.map(({ to, label }) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="footer-newsletter">
            <h2>Đăng ký nhận bản tin</h2>
            <fieldset disabled aria-label="Đăng ký nhận bản tin">
              <input type="text" aria-label="Họ tên" placeholder="Họ tên" />
              <input type="email" aria-label="Email" placeholder="Email" />
              <button type="button" className="button button--secondary">Theo dõi ngay</button>
            </fieldset>
          </div>
        </div>
        <div className="footer-bottom">
          <button type="button" className="back-to-top" onClick={goToTop}>
            <span aria-hidden="true">↑</span> Lên đầu trang
          </button>
          <small>© {siteName}</small>
        </div>
      </div>
    </footer>
  )
}

export function SiteLayout() {
  const { pathname, hash, key } = useLocation()
  const mainRef = useRef(null)

  useLayoutEffect(() => {
    const currentPath = pathname.replace(/\/+$/, '') || '/'
    const topic = topicLinks.find(({ to }) => to === currentPath)
    const article = getArticleFromPath(currentPath)
    const pageTitle = article?.title ?? topic?.label ?? 'Không tìm thấy trang'
    document.title = currentPath === '/' ? siteName : `${pageTitle} | ${siteName}`

    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'start' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, key])

  useScrollReveal(mainRef, pathname)

  function pauseOtherMedia({ target }) {
    if (!(target instanceof HTMLMediaElement)) return
    for (const player of mainRef.current.querySelectorAll('audio, video')) {
      if (player !== target && !player.paused) player.pause()
    }
  }

  return (
    <>
      <SiteHeader key={pathname} />
      <main ref={mainRef} id="noi-dung" tabIndex={-1} onPlayCapture={pauseOtherMedia}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
