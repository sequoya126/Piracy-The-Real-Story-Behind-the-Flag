import { forwardRef, useImperativeHandle, useRef } from 'react'
import { useAccessibility } from './accessibility-essentials/AccessibilityProvider'

export type AboutHandle = { open: () => void }

const About = forwardRef<AboutHandle>(function About(_, ref) {
  const box = useRef<HTMLDialogElement>(null)
  useImperativeHandle(ref, () => ({ open: () => box.current?.showModal() }))
  const { t } = useAccessibility()
  return (
    <>
      <button
        style={{
          fontSize: 'clamp(1.25rem, 6vw, 2rem)',
          padding: '0.75rem clamp(1.5rem, 8vw, 3rem)',
        }}
        onClick={() => box.current?.showModal()}
      >
        {t.about}
      </button>
      <dialog
        ref={box}
        style={{
          width: 'min(32rem, calc(100vw - 2rem))',
          maxWidth: '32rem',
          maxHeight: 'calc(100vh - 2rem)',
          overflow: 'auto',
          boxSizing: 'border-box',
          padding: '1rem',
          background: 'var(--accessibility-bg, #fff)',
          color: 'var(--accessibility-fg, #000)',
          border: '1px solid currentColor',
        }}
      >
        <h2>{t.about}</h2>
        <p>{t.aboutStory}</p>
        <p>{t.aboutDisclaimer}</p>
        <button onClick={() => box.current?.close()}>{t.close}</button>
      </dialog>
    </>
  )
})

export default About
