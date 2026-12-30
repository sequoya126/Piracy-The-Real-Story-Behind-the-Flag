import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
} from 'react'
import { useAccessibility } from './AccessibilityProvider'
import {
  contrastRatio,
  hasSufficientContrast,
} from './contrast'

const containerStyle: CSSProperties = {
  position: 'fixed',
  top: '12px',
  right: '12px',
  zIndex: 1000,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '8px',
  fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
}

const labelStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  fontSize: '13px',
}

function smallButtonStyle(foreground: string): CSSProperties {
  return {
    padding: '3px 7px',
    fontSize: '13px',
    fontFamily: 'inherit',
    lineHeight: 1.2,
    color: foreground,
    background: 'transparent',
    border: `1px solid ${foreground}`,
    borderRadius: '4px',
    cursor: 'pointer',
  }
}

export default function AccessibilityControls() {
  const {
    language,
    setLanguage,
    nightMode,
    setNightMode,
    effectiveBackground,
    effectiveText,
    setBackgroundColor,
    setTextColor,
    resetColors,
    t,
  } = useAccessibility()

  const [hovered, setHovered] = useState(false)
  const [focusWithin, setFocusWithin] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [coloursOpen, setColoursOpen] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const pointerTypeRef = useRef<string>('mouse')

  const visible = hovered || focusWithin || pinned
  const ratio = contrastRatio(effectiveBackground, effectiveText)
  const lowContrast = !hasSufficientContrast(effectiveBackground, effectiveText)
  const formattedRatio = (Math.floor(ratio * 100) / 100)
    .toFixed(2)
    .replace('.', language === 'fr' ? ',' : '.')

  useEffect(() => {
    if (!visible) setColoursOpen(false)
  }, [visible])

  useEffect(() => {
    if (!pinned) return

    const handlePointerDown = (event: PointerEvent) => {
      const container = containerRef.current
      const target = event.target
      if (target instanceof Node && container?.contains(target)) return

      setPinned(false)
      setHovered(false)
      setFocusWithin(false)
      if (
        document.activeElement instanceof HTMLElement &&
        container?.contains(document.activeElement)
      ) {
        document.activeElement.blur()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPinned(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [pinned])

  const handleSwitchClick = () => {
    setNightMode(!nightMode)
    const isTouch =
      pointerTypeRef.current === 'touch' ||
      window.matchMedia('(hover: none)').matches
    if (isTouch) setPinned(true)
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusWithin(false)
    }
  }

  const panelBackground = nightMode ? '#1f1f1f' : '#fffaf0'
  const panelForeground = nightMode ? '#f5f0e6' : '#1c1a17'
  const panelBorder = nightMode ? '#8a8175' : '#6b5d4a'
  const warningColour = nightMode ? '#ffb4b4' : '#a30015'

  const switchStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: nightMode ? 'flex-end' : 'flex-start',
    width: '52px',
    height: '28px',
    padding: '3px',
    boxSizing: 'border-box',
    borderRadius: '999px',
    border: `1px solid ${nightMode ? '#d8c9a3' : '#4a3a24'}`,
    background: nightMode ? '#242424' : '#fffaf0',
    cursor: 'pointer',
    flexShrink: 0,
  }

  const panelStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '8px',
    padding: '8px',
    boxSizing: 'border-box',
    maxWidth: 'calc(100vw - 24px)',
    borderRadius: '8px',
    border: `1px solid ${panelBorder}`,
    background: panelBackground,
    color: panelForeground,
    boxShadow: nightMode
      ? '0 2px 10px rgba(0, 0, 0, 0.5)'
      : '0 2px 10px rgba(0, 0, 0, 0.18)',
  }

  const smallButton = smallButtonStyle(panelForeground)

  return (
    <div
      ref={containerRef}
      style={containerStyle}
      onPointerEnter={(event) => {
        pointerTypeRef.current = event.pointerType
        if (event.pointerType !== 'touch') setHovered(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'touch') setHovered(false)
      }}
      onPointerDown={(event) => {
        pointerTypeRef.current = event.pointerType
      }}
      onFocus={() => setFocusWithin(true)}
      onBlur={handleBlur}
    >
      <button
        type="button"
        role="switch"
        aria-checked={nightMode}
        aria-label={t.nightMode}
        title={t.nightMode}
        onClick={handleSwitchClick}
        style={switchStyle}
      >
        <span
          aria-hidden="true"
          style={{
            display: 'grid',
            placeItems: 'center',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            fontSize: '11px',
            lineHeight: 1,
            background: nightMode ? '#f5e6c8' : '#3b2d1a',
            color: nightMode ? '#242424' : '#fffaf0',
          }}
        >
          {nightMode ? '☾' : '☀'}
        </span>
      </button>

      {visible && (
        <div style={panelStyle}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              aria-expanded={coloursOpen}
              aria-controls="accessibility-colours-panel"
              onClick={() => setColoursOpen((open) => !open)}
              style={smallButton}
            >
              {t.colours}
            </button>

            <div
              role="group"
              aria-label={t.language}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <span style={{ fontSize: '12px' }}>{t.language}</span>
              <button
                type="button"
                aria-pressed={language === 'en'}
                aria-label={t.switchToEnglish}
                onClick={() => setLanguage('en')}
                style={{
                  ...smallButton,
                  fontWeight: language === 'en' ? 700 : 400,
                }}
              >
                EN
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                aria-pressed={language === 'fr'}
                aria-label={t.switchToFrench}
                onClick={() => setLanguage('fr')}
                style={{
                  ...smallButton,
                  fontWeight: language === 'fr' ? 700 : 400,
                }}
              >
                FR
              </button>
            </div>
          </div>

          {coloursOpen && (
            <div
              id="accessibility-colours-panel"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                gap: '6px',
                minWidth: '190px',
                paddingTop: '6px',
                borderTop: `1px solid ${panelBorder}`,
              }}
            >
              <label style={labelStyle}>
                <span>{t.backgroundColour}</span>
                <input
                  type="color"
                  value={effectiveBackground}
                  onChange={(event) => setBackgroundColor(event.target.value)}
                  style={{
                    width: '38px',
                    height: '26px',
                    padding: 0,
                    border: `1px solid ${panelForeground}`,
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                />
              </label>

              <label style={labelStyle}>
                <span>{t.textColour}</span>
                <input
                  type="color"
                  value={effectiveText}
                  onChange={(event) => setTextColor(event.target.value)}
                  style={{
                    width: '38px',
                    height: '26px',
                    padding: 0,
                    border: `1px solid ${panelForeground}`,
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                />
              </label>

              <button
                type="button"
                onClick={resetColors}
                style={{ ...smallButton, alignSelf: 'flex-start' }}
              >
                {t.resetColours}
              </button>

              {lowContrast && (
                <p
                  role="status"
                  style={{
                    margin: 0,
                    maxWidth: '210px',
                    fontSize: '12px',
                    lineHeight: 1.35,
                    color: warningColour,
                  }}
                >
                  {t.contrastWarning(formattedRatio)}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
