import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import Dialog, {
  dialogActionsStyle,
  dialogButtonStyle,
  type DialogHandle,
} from './Dialog'
import { useAccessibility } from './accessibility-essentials/AccessibilityProvider'

export type ProfileHandle = DialogHandle

type ProfileProps = {
  onAddReview?: () => void
  onViewReviews?: () => void
}

const menuStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  minWidth: '10rem',
  maxWidth: '100%',
  marginTop: '0.5rem',
  padding: '0.35rem',
  boxSizing: 'border-box',
  border: '1px solid currentColor',
  borderRadius: '6px',
  background: 'var(--accessibility-bg, #fff)',
  color: 'var(--accessibility-fg, #000)',
} as const

const menuItemStyle = {
  ...dialogButtonStyle,
  width: '100%',
  boxSizing: 'border-box',
  border: '1px solid transparent',
  textAlign: 'left',
  whiteSpace: 'nowrap',
} as const

const Profile = forwardRef<ProfileHandle, ProfileProps>(function Profile(
  { onAddReview, onViewReviews },
  ref,
) {
  const { t } = useAccessibility()
  const dialogRef = useRef<DialogHandle>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const featuresButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  useImperativeHandle(ref, () => ({
    open: () => dialogRef.current?.open(),
    close: () => dialogRef.current?.close(),
  }))

  const focusItem = (index: number) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ??
        [],
    )
    if (items.length === 0) return
    items[(index + items.length) % items.length].focus()
  }

  const moveItemFocus = (current: HTMLElement, step: number) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ??
        [],
    )
    const index = items.indexOf(current as HTMLButtonElement)
    if (index === -1 || items.length === 0) return
    items[(index + step + items.length) % items.length].focus()
  }

  useEffect(() => {
    if (!menuOpen) return

    const frame = requestAnimationFrame(() => focusItem(0))

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !featuresRef.current?.contains(event.target)
      ) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

  const selectFeature = (action: 'add' | 'view') => {
    setMenuOpen(false)
    if (action === 'add') {
      if (onAddReview) {
        onAddReview()
      } else {
        setStatus(t.featureComingSoon)
      }
    } else if (onViewReviews) {
      onViewReviews()
    } else {
      setStatus(t.featureComingSoon)
    }
  }

  const handleFeatureKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!menuOpen) return

    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      setMenuOpen(false)
      featuresButtonRef.current?.focus()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusItem(0)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusItem(-1)
    }
  }

  return (
    <Dialog
      ref={dialogRef}
      labelledBy="profile-title"
      onClose={() => {
        setMenuOpen(false)
        setStatus(null)
      }}
    >
      <h2 id="profile-title" style={{ marginTop: 0 }}>
        {t.profile}
      </h2>
      <p>{t.profilePlaceholder}</p>
      <div style={dialogActionsStyle}>
        <div
          ref={featuresRef}
          onKeyDown={handleFeatureKeyDown}
          style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', maxWidth: '100%' }}
        >
          <button
            ref={featuresButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="profile-features-menu"
            aria-haspopup="menu"
            style={dialogButtonStyle}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {t.features}
          </button>
          {menuOpen && (
            <div
              ref={menuRef}
              id="profile-features-menu"
              role="menu"
              aria-label={t.features}
              style={menuStyle}
            >
              <button
                type="button"
                role="menuitem"
                style={menuItemStyle}
                onClick={() => selectFeature('add')}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    moveItemFocus(event.currentTarget, 1)
                  } else if (event.key === 'ArrowUp') {
                    event.preventDefault()
                    moveItemFocus(event.currentTarget, -1)
                  }
                }}
              >
                {t.addReview}
              </button>
              <button
                type="button"
                role="menuitem"
                style={menuItemStyle}
                onClick={() => selectFeature('view')}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    moveItemFocus(event.currentTarget, 1)
                  } else if (event.key === 'ArrowUp') {
                    event.preventDefault()
                    moveItemFocus(event.currentTarget, -1)
                  }
                }}
              >
                {t.viewReviews}
              </button>
            </div>
          )}
        </div>
        <button
          type="button"
          style={dialogButtonStyle}
          onClick={() => dialogRef.current?.close()}
        >
          {t.close}
        </button>
      </div>
      {status && (
        <p role="status" style={{ marginBottom: 0 }}>
          {status}
        </p>
      )}
    </Dialog>
  )
})

export default Profile
