export type Review = {
  id: string
  name: string
  text: string
}

const STORAGE_KEY = 'piracy:reviews'
const MAX_REVIEWS = 50

export const MAX_REVIEW_NAME_LENGTH = 40
export const MAX_REVIEW_TEXT_LENGTH = 1000

function isReview(value: unknown): value is Review {
  if (!value || typeof value !== 'object') return false
  const review = value as Record<string, unknown>
  return (
    typeof review.id === 'string' &&
    typeof review.name === 'string' &&
    typeof review.text === 'string'
  )
}

export function loadReviews(): Review[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isReview)
  } catch {
    return []
  }
}

export function saveReview(name: string, text: string): Review | null {
  const trimmedName = name.trim()
  const trimmedText = text.trim()
  if (!trimmedName || !trimmedText) return null

  const review: Review = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: trimmedName.slice(0, MAX_REVIEW_NAME_LENGTH),
    text: trimmedText.slice(0, MAX_REVIEW_TEXT_LENGTH),
  }

  try {
    const reviews = [review, ...loadReviews()].slice(0, MAX_REVIEWS)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews))
  } catch {
    // Storage may be unavailable; the review still exists for this session.
  }

  return review
}
