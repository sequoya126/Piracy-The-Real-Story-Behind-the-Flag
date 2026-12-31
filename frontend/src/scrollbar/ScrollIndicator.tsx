import { useEffect, useRef, useState } from 'react'
import '../scrollbar.css'

export default function ScrollIndicator({ active }: { active: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLSpanElement>(null)
  const lineFillRef = useRef<HTMLSpanElement>(null)
  const [scrollable, setScrollable] = useState(false)
  const [scrolling, setScrolling] = useState(false)

  useEffect(() => {
    if (!active) {
      setScrollable(false)
      return
    }

    let frame = 0
    let scrollTimeout: number | undefined

    const update = () => {
      const track = trackRef.current
      const thumb = thumbRef.current
      const lineFill = lineFillRef.current
      const root = document.documentElement
      const body = document.body
      const scrollHeight = Math.max(
        root.scrollHeight,
        body?.scrollHeight ?? 0,
      )
      const viewport = window.innerHeight
      const maxScroll = Math.max(0, scrollHeight - viewport)
      const trackHeight = track?.clientHeight ?? 0
      const hasScroll = trackHeight > 0 && maxScroll > 4
      const progress =
        hasScroll && maxScroll > 0
          ? Math.min(
              1,
              Math.max(0, (window.scrollY || root.scrollTop) / maxScroll),
            )
          : 0

      setScrollable(hasScroll)
      if (lineFill) lineFill.style.transform = `scaleX(${progress})`
      if (!thumb || trackHeight <= 0) return

      if (!hasScroll) {
        thumb.style.height = '0px'
        thumb.style.transform = 'translateX(-50%) translateY(0px)'
        return
      }

      const thumbHeight = Math.max(
        28,
        Math.min(trackHeight, (viewport / scrollHeight) * trackHeight),
      )
      const offset = progress * (trackHeight - thumbHeight)

      thumb.style.height = `${thumbHeight}px`
      thumb.style.transform = `translateX(-50%) translateY(${offset}px)`
    }

    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        update()
      })
    }

    const handleScroll = () => {
      setScrolling(true)
      window.clearTimeout(scrollTimeout)
      scrollTimeout = window.setTimeout(() => setScrolling(false), 700)
      schedule()
    }

    schedule()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('load', schedule)

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(schedule)
    resizeObserver?.observe(document.documentElement)
    if (document.body) resizeObserver?.observe(document.body)

    const mutationObserver =
      typeof MutationObserver === 'undefined'
        ? null
        : new MutationObserver(schedule)
    if (document.body) {
      mutationObserver?.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      })
    }

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('load', schedule)
      resizeObserver?.disconnect()
      mutationObserver?.disconnect()
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(scrollTimeout)
    }
  }, [active])

  const visible = active && scrollable

  return (
    <>
      <div
        className={[
          'scroll-progress-line',
          visible ? 'is-visible' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden="true"
      >
        <span ref={lineFillRef} className="scroll-progress-line__fill" />
      </div>
      <div
        ref={trackRef}
        className={[
          'scroll-indicator',
          visible ? 'is-visible' : '',
          scrolling ? 'is-scrolling' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden="true"
      >
        <span ref={thumbRef} className="scroll-indicator__thumb" />
      </div>
    </>
  )
}
