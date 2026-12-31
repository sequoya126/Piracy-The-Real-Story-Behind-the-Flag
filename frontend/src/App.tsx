import About, { type AboutHandle } from './About'
import AddReview, { type AddReviewHandle } from './AddReview'
import ContentSection from './ContentSection'
import ImageGallery from './ImageGallery'
import Navbar from './Navbar'
import Profile, { type ProfileHandle } from './Profile'
import ScrollIndicator from './scrollbar/ScrollIndicator'
import ViewReviews, { type ViewReviewsHandle } from './ViewReviews'
import AccessibilityControls from './accessibility-essentials/AccessibilityControls'
import Footer from './accessibility-essentials/Footer'
import { useAccessibility } from './accessibility-essentials/AccessibilityProvider'
import './page.css'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'

type Phase = 'waiting' | 'leaving' | 'done'

function Flag({
  leaving,
  onGone,
}: {
  leaving: boolean
  onGone: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const leaveStart = useRef<number | null>(null)

  useEffect(() => {
    if (leaving) {
      leaveStart.current = performance.now()
    }
  }, [leaving])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let frame = 0

    const draw = (time: number) => {
      const { width: w, height: h } = canvas

      ctx.clearRect(0, 0, w, h)

      const start = leaveStart.current
      const progress =
        start === null
          ? 0
          : Math.max(0, Math.min((time - start) / 1400, 1))
      const fly = progress ** 3

      for (let x = -4; x < w * 1.1; x += 4) {
        const u = x / w
        const phase = u * 11 - time * 0.0032
        const wave =
          Math.sin(phase) + 0.45 * Math.sin(phase * 2.1 + 1.7)
        const slope =
          Math.cos(phase) + 0.945 * Math.cos(phase * 2.1 + 1.7)
        const shade = Math.round(Math.max(0, 16 - slope * 13))

        ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade + 2})`

        const lift = wave * h * 0.035 * (1 + progress * 3)
        const dx = fly * w * 1.5 * (0.6 + u * 0.6)
        const dy = -fly * h * 0.5 * u

        ctx.fillRect(x + dx, -h * 0.15 + lift + dy, 5, h * 1.3)
      }

      if (progress === 1) {
        onGone()
      } else if (!reduceMotion) {
        frame = requestAnimationFrame(draw)
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight

      if (reduceMotion) {
        draw(0)
      }
    }

    window.addEventListener('resize', resize)
    resize()

    if (!reduceMotion) {
      frame = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [onGone])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        background: leaving ? 'transparent' : '#000',
      }}
    />
  )
}

const pageStyle: CSSProperties = {
  minHeight: '100vh',
  width: '100%',
  boxSizing: 'border-box',
  textAlign: 'center',
  background: 'var(--accessibility-bg, #d8c9a3)',
  color: 'var(--accessibility-fg, #211a12)',
  fontFamily: 'Georgia, serif',
}

const heroStyle: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: 'clamp(11rem, 45vw, 34rem)',
  overflow: 'hidden',
  background: 'linear-gradient(180deg, #2a2118 0%, #17120d 100%)',
}

const heroImageStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center 38%',
}

const heroShadeStyle: CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  background:
    'linear-gradient(180deg, rgba(0, 0, 0, 0.08) 0%, transparent 45%, rgba(0, 0, 0, 0.32) 100%)',
}

const contentStyle: CSSProperties = {
  width: '100%',
  maxWidth: '60rem',
  margin: '0 auto',
  boxSizing: 'border-box',
  padding: '2rem 1.25rem 6rem',
  display: 'grid',
  justifyItems: 'center',
  gap: '1rem',
}

const buttonStyle: CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '36vmin',
  height: '36vmin',
  borderRadius: '50%',
  background: 'transparent',
  border: 0,
  cursor: 'pointer',
}

export default function App() {
  const aboutRef = useRef<AboutHandle>(null)
  const profileRef = useRef<ProfileHandle>(null)
  const addReviewRef = useRef<AddReviewHandle>(null)
  const viewReviewsRef = useRef<ViewReviewsHandle>(null)
  const { t } = useAccessibility()
  const [phase, setPhase] = useState<Phase>('waiting')

  const finishOpening = useCallback(() => {
    setPhase('done')
  }, [])

  const galleryImages = [
    {
      src: '/images/TheTurthAboutPirates_IMG.jpeg',
      alt: t.galleryImageAlt,
    },
  ]

  const contentSections = [
    { id: 'history', title: t.history },
    { id: 'myths', title: t.myths },
    { id: 'ships', title: t.ships },
    { id: 'routes', title: t.routes },
    { id: 'sources', title: t.sources },
  ]

  const open = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    setPhase(reduceMotion ? 'done' : 'leaving')
  }

  return (
    <>
      <main
        style={pageStyle}
        aria-hidden={phase === 'waiting' ? true : undefined}
      >
        <Navbar
          onAbout={() => aboutRef.current?.open()}
          onProfile={() => profileRef.current?.open()}
        />
        <AddReview ref={addReviewRef} />
        <ViewReviews ref={viewReviewsRef} />
        <section style={heroStyle}>
          <img
            src="/images/TheTurthAboutPirates_IMG.jpeg"
            alt={t.heroImageAlt}
            style={heroImageStyle}
          />
          <div aria-hidden="true" style={heroShadeStyle} />
        </section>
        <section style={contentStyle}>
          <h1>{t.heading}</h1>
          <p>{t.placeholder}</p>
          <ImageGallery
            title={t.imageGallery}
            images={galleryImages}
            emptyMessage={t.noImagesAvailable}
          />
          <About ref={aboutRef} />
          <Profile
            ref={profileRef}
            onAddReview={() => {
              profileRef.current?.close()
              window.requestAnimationFrame(() => addReviewRef.current?.open())
            }}
            onViewReviews={() => {
              profileRef.current?.close()
              window.requestAnimationFrame(() => viewReviewsRef.current?.open())
            }}
          />
          <div style={{ width: '100%', maxWidth: '48rem' }}>
            {contentSections.map((section) => (
              <ContentSection
                key={section.id}
                id={section.id}
                title={section.title}
                body={t.contentComingSoon}
              />
            ))}
          </div>
        </section>
        <Footer />
      </main>

      {phase !== 'done' && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 900 }}>
          <Flag leaving={phase === 'leaving'} onGone={finishOpening} />

          {phase === 'waiting' && (
            <button
              type="button"
              className="open-site-button"
              style={buttonStyle}
              onClick={open}
              aria-label={t.openSite}
            />
          )}
        </div>
      )}

      <AccessibilityControls />
      <ScrollIndicator active={phase === 'done'} />
    </>
  )
}