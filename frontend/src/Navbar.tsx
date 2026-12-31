import type { CSSProperties } from 'react'

const LABELS = {
  logo: "Brand",
  about: "About",
  cta: "Learn",
  more: "More",
  profile: "Profile",
}

const navStyle: CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 500,
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem 1rem',
  padding: '0.75rem 1rem',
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

const ctaStyle: CSSProperties = {
  ...itemStyle,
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
  return (
    <nav aria-label="Main navigation" style={navStyle}>
      <span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
        {LABELS.logo}
      </span>
      <div style={itemsStyle}>
        <button type="button" onClick={onAbout} style={buttonStyle}>
          {LABELS.about}
        </button>
        <span style={ctaStyle}>{LABELS.cta}</span>
        <span style={itemStyle}>{LABELS.more}</span>
        <button type="button" onClick={onProfile} style={buttonStyle}>
          {LABELS.profile}
        </button>
      </div>
    </nav>
  )
}
