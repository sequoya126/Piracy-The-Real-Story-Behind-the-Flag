import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import Dialog, {
  dialogActionsStyle,
  dialogButtonStyle,
  type DialogHandle,
} from './Dialog'
import EmptyState from './EmptyState'
import { useAccessibility } from './accessibility-essentials/AccessibilityProvider'
import { loadReviews, type Review } from './reviewStore'

export type ViewReviewsHandle = DialogHandle

type DisplayReview = Review & { sample?: boolean }

const listStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  marginTop: '0.75rem',
}

const reviewStyle: CSSProperties = {
  padding: '0.75rem',
  border: '1px solid currentColor',
  borderRadius: '6px',
  overflowWrap: 'anywhere',
}

const ViewReviews = forwardRef<ViewReviewsHandle>(function ViewReviews(_, ref) {
  const { t } = useAccessibility()
  const dialogRef = useRef<DialogHandle>(null)
  const [savedReviews, setSavedReviews] = useState<Review[]>([])

  const placeholderReviews: DisplayReview[] = [
    {
      id: 'sample-1',
      name: t.sampleReviewer,
      text: t.sampleReviewOne,
      sample: true,
    },
    {
      id: 'sample-2',
      name: t.sampleReviewer,
      text: t.sampleReviewTwo,
      sample: true,
    },
  ]

  useImperativeHandle(ref, () => ({
    open: () => {
      setSavedReviews(loadReviews())
      dialogRef.current?.open()
    },
    close: () => dialogRef.current?.close(),
  }))

  return (
    <Dialog ref={dialogRef} labelledBy="view-reviews-title">
      <h2 id="view-reviews-title" style={{ marginTop: 0 }}>
        {t.viewReviews}
      </h2>

      {savedReviews.length === 0 ? (
        <EmptyState>{t.noReviewsYet}</EmptyState>
      ) : (
        <section aria-label={t.viewReviews} style={listStyle}>
          {savedReviews.map((review) => (
            <article key={review.id} style={reviewStyle}>
              <h3 style={{ margin: 0 }}>{review.name}</h3>
              <p style={{ margin: '0.5rem 0 0', whiteSpace: 'pre-wrap' }}>
                {review.text}
              </p>
            </article>
          ))}
        </section>
      )}

      <section aria-label={t.sampleReviews} style={{ marginTop: '1rem' }}>
        <h3 style={{ margin: 0 }}>{t.sampleReviews}</h3>
        <div style={listStyle}>
          {placeholderReviews.map((review) => (
            <article key={review.id} style={reviewStyle}>
              <p style={{ margin: 0 }}>
                <strong>{review.name}</strong>{' '}
                <span>({t.sampleReview})</span>
              </p>
              <p style={{ margin: '0.5rem 0 0', whiteSpace: 'pre-wrap' }}>
                {review.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div style={dialogActionsStyle}>
        <button
          type="button"
          style={dialogButtonStyle}
          onClick={() => dialogRef.current?.close()}
        >
          {t.close}
        </button>
      </div>
    </Dialog>
  )
})

export default ViewReviews
