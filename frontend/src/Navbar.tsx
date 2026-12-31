import type { CSSProperties } from 'react'
import { useAccessibility } from './accessibility-essentials/AccessibilityProvider'

const navStyle: CSSProperties = {
  position: 'sticky',
  top: 0,
  zIndex: 500,
  width: '100%',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem 1rem',
  padding: '0.75rem 4.75rem 0.75rem 1rem',
  boxSizing: 'border-box',
  background: 'var(--accessibility-bg, #fffaf0)',
  color: 'var(--accessibility-fg, #211a12)',
  borderBottom: '1px solid currentColor',
  fontFamily: 'Georgia, serif',
  fontSize: 'clamp(0.85rem, 2.5vw, 1rem)',
}

const itemsStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  flex: '1 1 auto',
}

const itemStyle: CSSProperties = {
  padding: '0.25rem 0.5rem',
  border: '1px solid transparent',
  whiteSpace: 'nowrap',
}

const buttonStyle: CSSProperties = {
  ...itemStyle,
  fontFamily: 'inherit',
  fontSize: 'inherit',
  color: 'inherit',
  background: 'transparent',
  border: '1px solid currentColor',
  borderRadius: '4px',
  cursor: 'pointer',
}

const brandStyle: CSSProperties = {
  ...buttonStyle,
  borderColor: 'transparent',
  fontWeight: 700,
}

const linkStyle: CSSProperties = {
  ...itemStyle,
  color: 'inherit',
  textDecoration: 'none',
}

const ctaStyle: CSSProperties = {
  ...linkStyle,
  borderColor: 'var(--accessibility-accent, currentColor)',
  color: 'var(--accessibility-accent, currentColor)',
  borderRadius: '4px',
}

export default function Navbar({
  onAbout,
  onProfile,
}: {
  onAbout: () => void
  onProfile: () => void
}) {
  const { t } = useAccessibility()

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <nav aria-label={t.mainNavigation} style={navStyle}>
      <button
        type="button"
        className="navbar-button"
        onClick={scrollToTop}
        aria-label={t.brandHome}
        style={brandStyle}
      >
        {t.brand}
      </button>
      <div style={itemsStyle}>
        <button
          type="button"
          className="navbar-button"
          onClick={onAbout}
          aria-haspopup="dialog"
          style={buttonStyle}
        >
          {t.about}
        </button>
        <a
          href="#history"
          className="navbar-link"
          aria-label={t.learnAria}
          style={ctaStyle}
        >
          {t.learn}
        </a>
        <a
          href="#sources"
          className="navbar-link"
          aria-label={t.moreAria}
          style={linkStyle}
        >
          {t.more}
        </a>
        <button
          type="button"
          className="navbar-button"
          onClick={onProfile}
          aria-haspopup="dialog"
          style={buttonStyle}
        >
          {t.profile}
        </button>
      </div>
    </nav>
  )
}
