import { forwardRef, useImperativeHandle, useRef } from 'react'
import { useAccessibility } from './accessibility-essentials/AccessibilityProvider'

export type AboutHandle = { open: () => void }

const About = forwardRef<AboutHandle>(function About(_, ref) {
  const box = useRef<HTMLDialogElement>(null)
  useImperativeHandle(ref, () => ({ open: () => box.current?.showModal() }))
  const { t } = useAccessibility()
  return (
    <>
      <button style={{ fontSize: '2rem', padding: '1rem 3rem' }} onClick={() => box.current?.showModal()}>{t.about}</button>
      <dialog
        ref={box}
        style={{
          maxWidth: '32rem',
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
