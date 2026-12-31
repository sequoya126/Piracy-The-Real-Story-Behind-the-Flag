import type { CSSProperties } from 'react'

export type ContentSectionData = {
  id: string
  title: string
  body: string
}

const sectionStyle: CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '2.25rem 0',
  borderTop: '1px solid currentColor',
  textAlign: 'left',
}

const headingStyle: CSSProperties = {
  margin: '0 0 0.75rem',
}

const bodyStyle: CSSProperties = {
  margin: 0,
  lineHeight: 1.6,
}

export default function ContentSection({ id, title, body }: ContentSectionData) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="content-section"
      style={sectionStyle}
    >
      <h2 id={`${id}-heading`} style={headingStyle}>
        {title}
      </h2>
      <p style={bodyStyle}>{body}</p>
    </section>
  )
}
