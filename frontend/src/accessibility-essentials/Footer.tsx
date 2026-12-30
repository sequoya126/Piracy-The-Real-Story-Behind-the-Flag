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
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem 1rem',
        color: 'var(--accessibility-fg, #211a12)',
        fontFamily: 'Georgia, serif',
        fontSize: '0.9rem',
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
