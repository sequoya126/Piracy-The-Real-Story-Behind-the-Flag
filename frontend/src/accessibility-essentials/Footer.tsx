import { useAccessibility } from './AccessibilityProvider'

export default function Footer() {
  const { t } = useAccessibility()

  return (
    <footer
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.5rem',
        padding: '0.75rem 1rem',
        boxSizing: 'border-box',
        background: 'var(--accessibility-bg, #d8c9a3)',
        color: 'var(--accessibility-fg, #211a12)',
        fontFamily: 'Georgia, serif',
        fontSize: 'clamp(0.75rem, 3vw, 0.9rem)',
        lineHeight: 1.3,
        pointerEvents: 'none',
      }}
    >
      <span>{t.footerRights}</span>
      <span
        aria-hidden="true"
        style={{
          width: '40px',
          height: '40px',
          boxSizing: 'border-box',
          flexShrink: 0,
          borderRadius: '50%',
          border: '1px solid currentColor',
        }}
      />
    </footer>
  )
}
