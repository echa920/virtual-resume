import { useState } from 'react'
import { profile } from '../portfolioData'
import assetUrl from '../assetUrl'
import { useActiveSection } from '../hooks'

// Sticky top bar. On phones the links fold into a menu button.
export default function Nav({ links }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(links.map((l) => l.id))

  return (
    <nav className="nav" aria-label="Main">
      <div className="nav-inner">
        <a className="nav-brand" href="#top" onClick={() => setOpen(false)}>
          <span className="nav-mark" aria-hidden="true">
            PE
          </span>
          <span className="nav-name">{profile.name}</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bars" aria-hidden="true" />
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
        </button>

        <div id="nav-links" className={open ? 'nav-links is-open' : 'nav-links'}>
          <ul>
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={active === link.id ? 'is-active' : undefined}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-small" href={assetUrl(profile.resume)} download onClick={() => setOpen(false)}>
            Résumé <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
