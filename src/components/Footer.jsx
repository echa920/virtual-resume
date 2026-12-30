import { profile } from '../portfolioData'
import assetUrl from '../assetUrl'
import { useScrolledPast } from '../hooks'

export default function Footer() {
  const showTop = useScrolledPast(700)

  return (
    <>
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <p className="footer-name">{profile.name}</p>
            <p className="footer-sub">
              {profile.location} · Intended major: {profile.major}
            </p>
          </div>
          <ul className="footer-links">
            <li>
              <a href={assetUrl(profile.resume)} download>
                Résumé (PDF)
              </a>
            </li>
            {profile.email ? (
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
            ) : null}
            {profile.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#top">Back to top ↑</a>
            </li>
          </ul>
        </div>
      </footer>

      <a href="#top" className={showTop ? 'to-top is-shown' : 'to-top'} aria-label="Back to top" tabIndex={showTop ? 0 : -1}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 14l6-6 6 6" />
        </svg>
      </a>
    </>
  )
}
