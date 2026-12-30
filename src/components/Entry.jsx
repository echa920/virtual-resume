import { useState } from 'react'
import MediaGallery from './MediaGallery'

// One activity: what it is and the headline facts first, the full story and
// the rest of the photos behind "Read the full story".
export default function Entry({ activity }) {
  const [open, setOpen] = useState(false)
  const storyId = `${activity.id}-story`
  const title = activity.title ?? activity.organization
  const media = activity.media ?? []

  return (
    <article id={activity.id} className="entry">
      <div className="entry-text">
        <p className="kicker">{activity.when}</p>
        <h3 className="entry-title">{title}</h3>
        {activity.subtitle ? <p className="entry-sub">{activity.subtitle}</p> : null}
        {activity.role ? <p className="entry-role">{activity.role}</p> : null}

        {activity.highlights?.length ? (
          <ul className="ticks entry-highlights">
            {activity.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        {activity.links?.length ? (
          <ul className="entry-links">
            {activity.links.map((link) => (
              <li key={link.href}>
                <a className="btn btn-small" href={link.href} target="_blank" rel="noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <div id={storyId} className="prose expandable" hidden={!open}>
          {activity.detail.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <button
          type="button"
          className="more"
          aria-expanded={open}
          aria-controls={storyId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Show less' : 'Read the full story'}
          <span className="more-icon" aria-hidden="true" />
        </button>
      </div>

      <MediaGallery items={media} limit={4} expanded={open} label={`${title}: photos and videos`} />
    </article>
  )
}
