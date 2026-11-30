import assetUrl from '../assetUrl'

// Three kinds of item, so a clip can live in the repo or on YouTube:
//
//   { type: 'image', src: 'robotics.jpg', caption: '...' }
//   { type: 'video', src: 'clip.mp4', poster: 'still.jpg', caption: '...' }
//   { type: 'embed', src: 'https://www.youtube.com/embed/ID', caption: '...' }
//
// Anything without a type is treated as an image, so older entries still work.
//
// Two optional layout flags, for images only:
//   fit: 'contain'  show the whole picture instead of cropping it to 4:3 —
//                   for drawings and screenshots where an edge holds detail
//   wide: true      span the full row, for very wide pictures
//   focus: 'center 80%'  which part of a cropped photo to keep in view
function Item({ item }) {
  if (item.type === 'embed') {
    return (
      <div className="media-frame">
        <iframe
          src={item.src}
          title={item.caption || 'Video'}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  if (item.type === 'video') {
    return (
      <video
        controls
        preload="none"
        playsInline
        poster={item.poster ? assetUrl(item.poster) : undefined}
      >
        <source src={assetUrl(item.src)} />
        Your browser cannot play this clip.
      </video>
    )
  }

  // The grid shows a crop; clicking opens the full picture.
  return (
    <a href={assetUrl(item.src)} target="_blank" rel="noreferrer">
      <img
        src={assetUrl(item.src)}
        alt={item.caption || ''}
        loading="lazy"
        className={item.fit === 'contain' ? 'is-contain' : undefined}
        style={item.focus ? { objectPosition: item.focus } : undefined}
      />
    </a>
  )
}

export default function MediaGallery({ items }) {
  if (!items?.length) return null

  return (
    <ul className="gallery">
      {items.map((item) => (
        <li key={item.src} className={item.type === 'embed' || item.wide ? 'is-wide' : undefined}>
          <Item item={item} />
          {item.caption ? <p className="caption">{item.caption}</p> : null}
        </li>
      ))}
    </ul>
  )
}
