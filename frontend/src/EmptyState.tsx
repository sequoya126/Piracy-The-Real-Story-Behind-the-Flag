import type { ReactNode } from 'react'

export default function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      style={{
        margin: 0,
        padding: '1rem',
        boxSizing: 'border-box',
        border: '1px dashed currentColor',
        borderRadius: '6px',
        lineHeight: 1.5,
        textAlign: 'center',
      }}
    >
      {children}
    </p>
  )
}
