// One numbered page section: index, heading, a one-line intro, then content.
export default function Section({ id, index, heading, intro, children, className }) {
  return (
    <section id={id} className={className ? `section ${className}` : 'section'} aria-labelledby={`${id}-title`}>
      <div className="section-head">
        <p className="section-index" aria-hidden="true">
          {String(index).padStart(2, '0')}
        </p>
        <h2 id={`${id}-title`} className="section-title">
          {heading}
        </h2>
        {intro ? <p className="section-intro">{intro}</p> : null}
      </div>
      {children}
    </section>
  )
}
