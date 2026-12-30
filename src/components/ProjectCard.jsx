import { useState } from 'react'
import assetUrl from '../assetUrl'
import MediaGallery from './MediaGallery'
import { useLightbox } from '../lightboxContext'

// An engineering project: the headline facts up front, the full write-up and
// every photo behind one "details" button. The details stay mounted with
// [hidden] so the printed page carries them.
export default function ProjectCard({ project, media = [] }) {
  const [open, setOpen] = useState(false)
  const { open: openLightbox } = useLightbox()
  const detailsId = `${project.id}-details`

  const coverIndex = project.cover ? media.findIndex((m) => m.src === project.cover.src) : -1
  const viewCover = () => {
    if (coverIndex >= 0) openLightbox(media, coverIndex)
    else openLightbox([{ type: 'image', ...project.cover, caption: project.cover.alt }], 0)
  }

  const hasDetails =
    project.responsibilities?.length || project.challenges?.length || project.results?.length || media.length

  return (
    <article id={project.id} className={project.cover ? 'project' : 'project project--text'}>
      <div className="project-visual">
        {project.cover ? (
          <button
            type="button"
            className={project.cover.fit === 'contain' ? 'project-cover is-paper' : 'project-cover'}
            onClick={viewCover}
            aria-label={`View photo: ${project.cover.alt}`}
          >
            <img
              src={assetUrl(project.cover.src)}
              alt={project.cover.alt}
              loading="lazy"
              decoding="async"
              style={project.cover.focus ? { objectPosition: project.cover.focus } : undefined}
            />
          </button>
        ) : (
          <div className="project-figure" aria-hidden="true">
            <span className="project-figure-value">{project.figure?.value ?? project.result}</span>
            {project.figure?.label ? <span className="project-figure-label">{project.figure.label}</span> : null}
          </div>
        )}
      </div>

      <div className="project-body">
        <p className="kicker">{project.context}</p>
        <h3 className="project-title">{project.title}</h3>

        <dl className="project-meta">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>{project.result}</dd>
          </div>
        </dl>

        <p className="project-overview">{project.overview}</p>

        {project.specs?.length ? (
          <dl className="specs">
            {project.specs.map((spec) => (
              <div key={spec.label} className="spec">
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {hasDetails ? (
          <button
            type="button"
            className="more"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Hide project details' : 'View project details'}
            <span className="more-icon" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div id={detailsId} className="project-details expandable" hidden={!open}>
        <div className="detail-grid">
          {project.responsibilities?.length ? (
            <div className="detail-block">
              <h4>What I did</h4>
              <ul className="ticks">
                {project.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.challenges?.length ? (
            <div className="detail-block">
              <h4>Problem and fix</h4>
              {project.challenges.map((c) => (
                <dl key={c.problem} className="challenge">
                  <dt>Problem</dt>
                  <dd>{c.problem}</dd>
                  <dt>Fix</dt>
                  <dd>{c.solution}</dd>
                </dl>
              ))}
            </div>
          ) : null}

          {project.results?.length ? (
            <div className="detail-block">
              <h4>Result</h4>
              <ul className="ticks">
                {project.results.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {project.related ? <p className="detail-note">{project.related}</p> : null}
            </div>
          ) : null}
        </div>

        <MediaGallery items={media} label={`${project.title}: photos and videos`} />
      </div>
    </article>
  )
}
