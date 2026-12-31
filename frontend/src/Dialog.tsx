import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react'

export type DialogHandle = {
  open: () => void
  close: () => void
}

type DialogProps = {
  labelledBy: string
  children: ReactNode
  onClose?: () => void
}

export const dialogButtonStyle: CSSProperties = {
  padding: '0.4rem 0.9rem',
  fontFamily: 'inherit',
  fontSize: '1rem',
  color: 'inherit',
  background: 'transparent',
  border: '1px solid currentColor',
  borderRadius: '4px',
  cursor: 'pointer',
}

export const dialogActionsStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  gap: '0.5rem',
  marginTop: '1rem',
}

const Dialog = forwardRef<DialogHandle, DialogProps>(function Dialog(
  { labelledBy, children, onClose },
  ref,
) {
  const box = useRef<HTMLDialogElement>(null)

  useImperativeHandle(ref, () => ({
    open: () => {
      if (box.current && !box.current.open) box.current.showModal()
    },
    close: () => box.current?.close(),
  }))

  return (
    <dialog
      ref={box}
      aria-labelledby={labelledBy}
      onClose={onClose}
      style={{
        width: 'min(32rem, calc(100vw - 2rem))',
        maxWidth: '32rem',
        maxHeight: 'calc(100vh - 2rem)',
        overflow: 'auto',
        boxSizing: 'border-box',
        padding: '1.25rem',
        borderRadius: '8px',
        background: 'var(--accessibility-bg, #fff)',
        color: 'var(--accessibility-fg, #000)',
        border: '1px solid currentColor',
      }}
    >
      {children}
    </dialog>
  )
})

export default Dialog
