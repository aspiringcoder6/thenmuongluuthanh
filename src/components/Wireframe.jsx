import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { artwork } from '../artwork.js'
import AmbientBackdrop from './AmbientBackdrop.jsx'

export function RouteButton({ to, children, secondary = false }) {
  return (
    <Link className={`button${secondary ? ' button--secondary' : ''}`} to={to}>
      {children}
    </Link>
  )
}

export function PageHeading({ title, titleLines, description, illustration, sections, sound = false, children }) {
  return (
    <header className="page-heading">
      <img className="page-landscape" src={artwork.mountains} alt="" />
      <AmbientBackdrop />
      <div className="container">
        <div className="page-topline">
          <nav className="breadcrumbs" aria-label="Đường dẫn trang">
            <Link to="/">Trang chủ</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{title}</span>
          </nav>
          {sound && <SoundToggle label="Đàn tính và hát Then" />}
        </div>
        <div className="page-heading-inner">
          {illustration && <img className="page-illustration" src={illustration} alt="" />}
          <h1 className="display-title" aria-label={title}>{titleLines ? <>{titleLines[0]}<br />{titleLines[1]}</> : title}</h1>
          {description && <p className="page-description">{description}</p>}
          {children}
          {sections && (
            <nav className="section-links" aria-label={`Các mục trong ${title}`}>
              {sections.map(({ id, title: label, number }, index) => (
                <RouteButton key={id} to={`#${id}`} secondary={index > 0}>
                  {number && <span aria-hidden="true">{number}</span>}{label}
                </RouteButton>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}

export function Section({ id, title, number, tone = 'plain', children }) {
  return (
    <section id={id} className={`section section--${tone}`} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <AmbientBackdrop subtle />
      <div className="container">
        <h2 className="section-title" id={`${id}-title`}><span>{number && `${number}. `}{title}</span></h2>
        {children}
      </div>
    </section>
  )
}

export function MediaSlot({ label, shape = 'landscape', kind = 'image', src, fit = 'contain' }) {
  return (
    <span className={`media-slot media-slot--${shape} media-slot--${kind}${src ? ` media-slot--${fit}` : ' media-slot--pending'}`}>
      {src ? <img src={src} alt={label} loading="lazy" /> : (
        <span className="media-slot-caption">
          <span className="media-icon" aria-hidden="true">{kind === 'video' ? '▷' : '◇'}</span>
          <span>{label}</span>
        </span>
      )}
    </span>
  )
}

export function TextSlot() {
  return <div className="text-slot" aria-hidden="true"><span /><span /><span /></div>
}

export function DetailButton({ title, label, className = 'button button--secondary', content, children, ariaLabel }) {
  const dialog = useRef(null)
  return (
    <>
      <button type="button" className={className} aria-label={ariaLabel} aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>{children ?? label ?? title}</button>
      <dialog className="detail-dialog" ref={dialog} aria-label={title}>
        <header><h2>{title}</h2><button type="button" className="button button--secondary" onClick={() => dialog.current.close()}>Đóng</button></header>
        {content ?? <p className="muted">Nội dung sẽ được cập nhật.</p>}
      </dialog>
    </>
  )
}

export function MediaCard({ title, label, kind, src, fit, description, action, media }) {
  return (
    <article className="card">
      {media ?? <MediaSlot label={label} kind={kind} src={src} fit={fit} />}
      <h3>{title}</h3>
      {description && <p className="card-copy muted">{description}</p>}
      {action && <div className="card-action">{action}</div>}
    </article>
  )
}

export function SoundToggle({ label }) {
  return <button type="button" className="button button--secondary sound-toggle" disabled title="Bản thu sẽ được cập nhật"><span aria-hidden="true">♫</span> {label}</button>
}

const waveHeights = [9, 18, 12, 29, 22, 34, 17, 12, 24, 30, 12, 25, 36, 20, 11, 29, 17, 24, 34, 15, 9, 21, 26, 12]

export function AudioSlot({ label, src, description, full = false }) {
  return (
    <div className="audio-slot">
      <div className="audio-slot-label">
        <span className="audio-icon" aria-hidden="true">♫</span>
        <div>
          <div>{label}</div>
          {description && <small>{description}</small>}
        </div>
        {full && !src && <button type="button" className="button button--secondary audio-all" disabled>Phát toàn bộ</button>}
      </div>
      <div className="audio-wave" aria-hidden="true">
        {[...waveHeights, ...waveHeights].map((height, index) => <i key={index} style={{ '--wave-height': `${height}px` }} />)}
      </div>
      {src ? <audio controls src={src} aria-label={label} /> : (
        <div className="audio-controls"><button type="button" disabled aria-label={`Phát: ${label}`}>▶</button><span className="audio-track" aria-hidden="true" /><small>Bản thu sẽ được cập nhật</small></div>
      )}
    </div>
  )
}

export function JourneyLinks({ items, title = 'Tiếp tục hành trình' }) {
  return (
    <nav className="container journey" aria-label="Tiếp tục hành trình">
      <div className="journey-inner">
        <h2>{title}</h2>
        <div className="journey-links">
          {items.map(({ to, label, secondary }, index) => (
            <RouteButton key={to} to={to} secondary={secondary ?? (index === 0)}>
              {label}
            </RouteButton>
          ))}
        </div>
      </div>
    </nav>
  )
}
