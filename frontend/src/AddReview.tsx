import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react'
import Dialog, {
  dialogActionsStyle,
  dialogButtonStyle,
  type DialogHandle,
} from './Dialog'
import { useAccessibility } from './accessibility-essentials/AccessibilityProvider'
import {
  MAX_REVIEW_NAME_LENGTH,
  MAX_REVIEW_TEXT_LENGTH,
  saveReview,
} from './reviewStore'

export type AddReviewHandle = DialogHandle

const fieldStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
  marginTop: '0.75rem',
  fontSize: '0.95rem',
}

const inputStyle: CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '0.5rem',
  fontFamily: 'inherit',
  fontSize: '1rem',
  color: 'inherit',
  background: 'transparent',
  border: '1px solid currentColor',
  borderRadius: '4px',
}

const AddReview = forwardRef<AddReviewHandle>(function AddReview(_, ref) {
  const { t } = useAccessibility()
  const dialogRef = useRef<DialogHandle>(null)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  useImperativeHandle(ref, () => ({
    open: () => dialogRef.current?.open(),
    close: () => dialogRef.current?.close(),
  }))

  const reset = () => {
    setName('')
    setText('')
    setError(null)
    setSaved(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim()) {
      setSaved(false)
      setError(t.reviewNameRequired)
      return
    }
    if (!text.trim()) {
      setSaved(false)
      setError(t.reviewTextRequired)
      return
    }

    saveReview(name, text)
    setName('')
    setText('')
    setError(null)
    setSaved(true)
  }

  return (
    <Dialog ref={dialogRef} labelledBy="add-review-title" onClose={reset}>
      <h2 id="add-review-title" style={{ marginTop: 0 }}>
        {t.addReview}
      </h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="review-name" style={fieldStyle}>
          <span>{t.reviewName}</span>
          <input
            id="review-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            maxLength={MAX_REVIEW_NAME_LENGTH}
            aria-invalid={error && !name.trim() ? true : undefined}
            onChange={(event) => {
              setName(event.target.value)
              setError(null)
              setSaved(false)
            }}
            style={inputStyle}
          />
        </label>

        <label htmlFor="review-text" style={fieldStyle}>
          <span>{t.reviewText}</span>
          <textarea
            id="review-text"
            name="review"
            rows={4}
            value={text}
            maxLength={MAX_REVIEW_TEXT_LENGTH}
            aria-invalid={error && !text.trim() ? true : undefined}
            onChange={(event) => {
              setText(event.target.value)
              setError(null)
              setSaved(false)
            }}
            style={{ ...inputStyle, minHeight: '6rem', resize: 'vertical' }}
          />
        </label>

        {error && (
          <p role="alert" style={{ margin: '0.75rem 0 0' }}>
            {error}
          </p>
        )}

        {saved && (
          <p role="status" style={{ margin: '0.75rem 0 0' }}>
            {t.reviewSaved}
          </p>
        )}

        <div style={dialogActionsStyle}>
          <button type="submit" style={dialogButtonStyle}>
            {t.save}
          </button>
          <button
            type="button"
            style={dialogButtonStyle}
            onClick={() => dialogRef.current?.close()}
          >
            {t.cancel}
          </button>
        </div>
      </form>
    </Dialog>
  )
})

export default AddReview
