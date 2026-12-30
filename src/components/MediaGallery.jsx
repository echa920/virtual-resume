import assetUrl from '../assetUrl'
import { useLightbox } from '../lightboxContext'

// A grid of same-shaped tiles; clicking any tile opens the full picture or
// plays the clip in the shared lightbox, which pages through the whole set.
//
// Items, in portfolioData.js:
//   { type: 'image', src: 'media/x.jpg', caption: '...' }
//   { type: 'video', src: 'media/x.mp4', poster: 'media/x-poster.jpg', caption: '...' }
//   { type: 'embed', src: 'https://www.youtube.com/embed/ID', poster: '...', caption: '...' }
// Optional on images:
//   fit: 'contain'       show the whole picture on paper-white instead of
//                        cropping it: drawings, certificates, screenshots
//   focus: 'center 30%'  which part of a cropped photo stays in view
//   alt: '...'           when the caption alone does not describe the picture
//
// `limit` shows only the first few until `expanded`. The rest stay in the
// page with [hidden], so printing still shows every one.
export default function MediaGallery({ items, limit = Infinity, expanded = true, label }) {
  const { open } = useLightbox()
  if (!items?.length) return null

  const shown = expanded ? items.length : Math.min(limit, items.length)
  const extra = items.length - shown

  return (
    <ul className="gallery" aria-label={label}>
      {items.map((item, i) => {
        const isVideo = item.type === 'video' || item.type === 'embed'
        const still = isVideo ? item.poster : item.src
        const lastShown = !expanded && extra > 0 && i === shown - 1

        return (
          <li key={item.src} className="gallery-item" hidden={i >= shown}>
            <button
              type="button"
              className={item.fit === 'contain' ? 'tile is-paper' : 'tile'}
              onClick={() => open(items, i)}
              aria-label={`${isVideo ? 'Play video' : 'View photo'}: ${item.caption || ''}`}
            >
              {still ? (
                <img
                  src={assetUrl(still)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={item.focus ? { objectPosition: item.focus } : undefined}
                />
              ) : null}
              {isVideo ? (
                <span className="tile-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
              ) : null}
              {lastShown ? (
                <span className="tile-more" aria-hidden="true">
                  +{extra}
                </span>
              ) : null}
            </button>
            {item.caption ? <p className="caption">{item.caption}</p> : null}
          </li>
        )
      })}
    </ul>
  )
}
