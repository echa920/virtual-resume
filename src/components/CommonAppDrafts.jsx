import { activities, commonAppOrder, projects, honors, ACTIVITY_LIMIT, HONORS_LIMIT } from '../portfolioData'
import { totalAnnualHours, missingFields } from '../validation'
import CommonAppFields from './CommonAppFields'

// Only in the ?form working view: each activity exactly as it goes into the
// Common App, with counters and copy buttons, plus everything still missing.
export default function CommonAppDrafts() {
  const ordered = commonAppOrder.map((id) => activities.find((a) => a.id === id)).filter(Boolean)
  const incomplete = ordered.filter((a) => missingFields(a).length > 0)
  const todos = projects.filter((p) => p.todo?.length)

  return (
    <div className="drafts">
      <dl className="drafts-totals">
        <div>
          <dt>Activities</dt>
          <dd className={ordered.length > ACTIVITY_LIMIT ? 'is-over' : undefined}>
            {ordered.length} <span>of {ACTIVITY_LIMIT}</span>
          </dd>
        </div>
        <div>
          <dt>Honors</dt>
          <dd className={honors.length > HONORS_LIMIT ? 'is-over' : undefined}>
            {honors.length} <span>of {HONORS_LIMIT}</span>
          </dd>
        </div>
        <div>
          <dt>Hours per year</dt>
          <dd>{totalAnnualHours(ordered).toLocaleString('en-US')}</dd>
        </div>
      </dl>

      {incomplete.length ? (
        <p className="warn">
          {incomplete.length} of {ordered.length} activities are missing form fields. Each one says
          which below.
        </p>
      ) : null}

      {todos.length ? (
        <div className="card drafts-todo">
          <h3 className="card-title">Still to add to the project pages</h3>
          <ul>
            {todos.map((p) => (
              <li key={p.id}>
                <strong>{p.title}:</strong> {p.todo.join('; ')}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <ol className="drafts-list">
        {ordered.map((activity, i) => (
          <li key={activity.id} className="card">
            <h3 className="card-title">
              {i + 1}. {activity.title ?? activity.organization}
            </h3>
            <CommonAppFields activity={activity} />
          </li>
        ))}
      </ol>
    </div>
  )
}
