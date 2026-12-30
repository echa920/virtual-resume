import { timeline } from '../portfolioData'

export default function Timeline() {
  return (
    <ol className="timeline">
      {timeline.map((period) => (
        <li key={period.when} className="tl-period">
          <div className="tl-when">
            <span className="tl-year">{period.when}</span>
            {period.note ? <span className="tl-note">{period.note}</span> : null}
          </div>
          <ul className="tl-items">
            {period.items.map((item) => (
              <li key={item.text}>
                {item.href ? <a href={item.href}>{item.text}</a> : item.text}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
