import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import assetUrl from '../assetUrl'
import { LightboxContext } from '../lightboxContext'

// One full-screen viewer for every photo and clip on the page. Built on
// <dialog>, which brings focus trapping, Esc to close and focus return with it.
export default function LightboxProvider({ children }) {
  const dialogRef = useRef(null)
  const [state, setState] = useState({ items: [], index: 0 })

  const open = useCallback((items, index) => {
    setState({ items, index })
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const close = useCallback(() => dialogRef.current?.close(), [])

  const step = useCallback((delta) => {
    setState((s) => ({ ...s, index: (s.index + delta + s.items.length) % s.items.length }))
  }, [])

  // Arrow keys page through the set while the viewer is open.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    const onKey = (event) => {
      if (event.key === 'ArrowRight') step(1)
      else if (event.key === 'ArrowLeft') step(-1)
    }
    dialog.addEventListener('keydown', onKey)
    return () => dialog.removeEventListener('keydown', onKey)
  }, [step])

  // Stop a clip when the viewer closes, so it does not keep playing unseen.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    const onClose = () => setState((s) => ({ ...s, items: [] }))
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [])

  const value = useMemo(() => ({ open }), [open])
  const item = state.items[state.index]
  const many = state.items.length > 1

  return (
    <LightboxContext.Provider value={value}>
      {children}

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={item?.caption || 'Media viewer'}
        // A click on the backdrop lands on the dialog itself; inside, on content.
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        {item ? (
          <figure className="lightbox-figure">
            <div className="lightbox-stage">
              {item.type === 'embed' ? (
                <iframe
                  key={item.src}
                  className="lightbox-embed"
                  src={item.src}
                  title={item.caption || 'Video'}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : item.type === 'video' ? (
                <video
                  key={item.src}
                  src={assetUrl(item.src)}
                  poster={item.poster ? assetUrl(item.poster) : undefined}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <img
                  key={item.src}
                  src={assetUrl(item.src)}
                  alt={item.alt || item.caption || ''}
                  className={item.fit === 'contain' ? 'is-paper' : undefined}
                />
              )}
            </div>
            <figcaption className="lightbox-caption">
              {many ? (
                <span className="lightbox-count">
                  {state.index + 1} / {state.items.length}
                </span>
              ) : null}
              {item.caption}
            </figcaption>
          </figure>
        ) : null}

        <button type="button" className="lightbox-btn lightbox-close" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {many ? (
          <>
            <button type="button" className="lightbox-btn lightbox-prev" onClick={() => step(-1)} aria-label="Previous">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className="lightbox-btn lightbox-next" onClick={() => step(1)} aria-label="Next">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        ) : null}
      </dialog>
    </LightboxContext.Provider>
  )
}
