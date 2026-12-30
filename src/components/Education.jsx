import { profile, honors } from '../portfolioData'

export default function Education() {
  return (
    <div className="edu-grid">
      <div className="card edu-school">
        <p className="kicker">Expected graduation: {profile.graduationYear}</p>
        <h3 className="edu-name">{profile.school}</h3>
        <p className="edu-place">{profile.location}</p>

        <dl className="edu-stats">
          {profile.gpa ? (
            <div>
              <dt>{profile.gpaLabel}</dt>
              <dd>{profile.gpa}</dd>
            </div>
          ) : null}
          {profile.classRank ? (
            <div>
              <dt>Class rank</dt>
              <dd>{profile.classRank}</dd>
            </div>
          ) : null}
        </dl>

        {profile.systemNote ? <p className="edu-note">{profile.systemNote}</p> : null}

        <h4 className="label">Relevant coursework</h4>
        <ul className="chips">
          {profile.coursework.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </div>

      <div className="card edu-honors">
        <h3 className="card-title">Honors</h3>
        <ul className="honor-list">
          {honors.map((honor) => (
            <li key={honor.id}>
              <span className="honor-title">{honor.title}</span>
              <span className="honor-meta">
                {honor.level}
                {honor.year ? ` · ${honor.year}` : ''}
              </span>
            </li>
          ))}
        </ul>

        <div className="skills">
          <div>
            <h4 className="label">Languages</h4>
            <ul className="chips">
              {profile.languages.map((language) => (
                <li key={language.name}>
                  {language.name} <span className="chip-dim">{language.level}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="label">Programming</h4>
            <ul className="chips">
              {profile.programming.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
