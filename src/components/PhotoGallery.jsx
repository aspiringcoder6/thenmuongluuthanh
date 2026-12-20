import { useRef, useState } from 'react'

export default function PhotoGallery({ photos, label, className = '', captions = false, previewCount = photos.length }) {
  const dialog = useRef(null)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const selected = selectedIndex === null ? null : photos[selectedIndex]
  const previews = photos.slice(0, previewCount)

  function openPhoto(index) {
    setSelectedIndex(index)
    dialog.current.showModal()
  }

  function movePhoto(direction) {
    setSelectedIndex((index) => (index + direction + photos.length) % photos.length)
  }

  return (
    <>
      <ul className={`photo-gallery ${className}`} aria-label={label}>
        {previews.map((photo, index) => (
          <li key={`${photo.src}-${photo.alt}`}>
            <figure>
              <button className="photo-thumbnail" type="button" aria-haspopup="dialog" aria-label={`Mở ảnh lớn: ${photo.alt}`} onClick={() => openPhoto(index)}>
                <img src={photo.src} alt="" loading="lazy" />
                <span aria-hidden="true">↗</span>
              </button>
              {captions && <figcaption>{photo.caption ?? photo.alt}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      <dialog className="photo-dialog" ref={dialog} aria-label={selected?.alt ?? label} onClose={() => setSelectedIndex(null)}>
        <div className="photo-dialog-actions">
          <button className="button button--secondary" type="button" onClick={() => dialog.current.close()}>Đóng ảnh</button>
          {selected && photos.length > 1 && (
            <div className="photo-dialog-nav" role="group" aria-label="Điều hướng ảnh">
              <button className="carousel-arrow" type="button" aria-label="Ảnh trước" onClick={() => movePhoto(-1)}>‹</button>
              <span aria-live="polite">{selectedIndex + 1} / {photos.length}</span>
              <button className="carousel-arrow" type="button" aria-label="Ảnh sau" onClick={() => movePhoto(1)}>›</button>
            </div>
          )}
        </div>
        {selected && (
          <figure>
            <img src={selected.src} alt={selected.alt} />
            <figcaption>
              {selected.alt}
              {selected.source && <a href={selected.source} target="_blank" rel="noreferrer">{selected.credit ? `Ảnh: ${selected.credit}` : 'Nguồn ảnh'}</a>}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
