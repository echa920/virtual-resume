import { profile } from '../portfolioData'
import assetUrl from '../assetUrl'

export default function Hero() {
  const github = profile.links.find((l) => l.label === 'GitHub')

  return (
    <header id="top" className="hero">
      <div className="hero-grid">
        <div className="hero-text">
          <p className="eyebrow">
            {profile.location} · Class of {profile.graduationYear}
          </p>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-roles">
            {profile.roles.map((role, i) => (
              <span key={role}>
                {i ? <span className="sep" aria-hidden="true">/</span> : null}
                {role}
              </span>
            ))}
          </p>
          <p className="hero-motto">{profile.motto}</p>
          <p className="hero-intro">{profile.intro}</p>
          {profile.badge ? <p className="badge">{profile.badge}</p> : null}

          <div className="hero-actions">
            <a className="btn btn-primary" href="#engineering">
              See my engineering work
            </a>
            <a className="btn" href={assetUrl(profile.resume)} download>
              Download résumé (PDF)
            </a>
            {github ? (
              <a className="btn btn-ghost" href={github.href} target="_blank" rel="noreferrer">
                <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                GitHub
              </a>
            ) : null}
          </div>
        </div>

        {profile.photo?.src ? (
          <figure className="hero-photo">
            <img
              src={assetUrl(profile.photo.src)}
              alt={profile.photo.alt}
              style={profile.photo.focus ? { objectPosition: profile.photo.focus } : undefined}
              fetchPriority="high"
            />
            {profile.photo.caption ? <figcaption>{profile.photo.caption}</figcaption> : null}
          </figure>
        ) : null}
      </div>

      <dl className="facts">
        {profile.quickFacts.map((fact) => (
          <div key={fact.label} className="fact">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}
