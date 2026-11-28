import { LIMITS } from './portfolioData'

// Everything the Common App requires for an activity. A blank here is a blank
// on the form, so the site names them rather than quietly rendering nothing.
const REQUIRED = [
  { key: 'position', label: 'Position / leadership' },
  { key: 'organization', label: 'Organization' },
  { key: 'description', label: 'Description' },
  { key: 'grades', label: 'Grade levels' },
  { key: 'timing', label: 'Timing' },
  { key: 'hoursPerWeek', label: 'Hours per week' },
  { key: 'weeksPerYear', label: 'Weeks per year' },
  { key: 'continueInCollege', label: 'Continue in college' },
]

function isBlank(value) {
  if (value === null || value === undefined) return true
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'string') return value.trim() === ''
  return false
}

// An activity can opt a field out with notRequired, e.g. ['grades'], when the
// field genuinely does not apply to it, so the page stops asking for it.
export function missingFields(activity) {
  const skip = activity.notRequired ?? []
  return REQUIRED.filter((field) => !skip.includes(field.key) && isBlank(activity[field.key])).map(
    (f) => f.label,
  )
}

export function overLimitFields(activity) {
  return ['position', 'organization', 'description']
    .filter((key) => (activity[key] ?? '').length > LIMITS[key])
    .map((key) => key)
}

export function annualHours(activity) {
  if (activity.hoursPerWeek === null || activity.weeksPerYear === null) return null
  return activity.hoursPerWeek * activity.weeksPerYear
}

export function totalAnnualHours(list) {
  return list.reduce((sum, activity) => sum + (annualHours(activity) ?? 0), 0)
}
