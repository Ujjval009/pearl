import { useEffect, useRef, useState } from 'react'
import { content } from '../content'
import { useReducedMotion } from '../lib/media'
import { Mirror } from './Mirror'

export function Hero() {
  const reduced = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const [fallback, setFallback] = useState(false)
  const h = content.hero

  // Plays once when the page is ready and holds its last frame. Blocked autoplay shows the end frame instead.
  useEffect(() => {
    if (reduced) return
    const v = video.current
    if (!v) return
    v.muted = true
    v.setAttribute('muted', '')
    const start = () => {
      const p = v.play()
      if (p) p.catch(() => setFallback(true))
    }
    if (document.readyState === 'complete') start()
    else {
      window.addEventListener('load', start, { once: true })
      return () => window.removeEventListener('load', start)
    }
  }, [reduced])

  const showStill = reduced || fallback

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__halo" aria-hidden="true" />
      <div className="wrap grid12 hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="t-hero" data-hero-lines>
            <span className="ln"><span style={{ '--i': 0 } as React.CSSProperties}>{h.lineOne}</span></span>
            <span className="ln">
              <span style={{ '--i': 1 } as React.CSSProperties}>
                {h.lineTwoLead} <span className="hero__script">{h.script}</span>
              </span>
            </span>
          </h1>
          <p className="hero__text lead muted measure" data-hero-fade style={{ '--i': 0 } as React.CSSProperties}>{h.text}</p>
          <div className="hero__actions" data-hero-fade style={{ '--i': 1 } as React.CSSProperties}>
            <a className="btn btn-primary" href="#invitation">
              <span className="pearl-dot" aria-hidden="true" />
              {h.cta}
            </a>
            <a className="link" href="#classes">{h.link}</a>
          </div>
        </div>

        <div className="hero__media">
          <Mirror glow={1}>
            {showStill ? (
              <img
                src="/media/01-hero-curtain-end.webp"
                alt={h.videoAlt}
                width={720}
                height={1280}
                fetchPriority="high"
              />
            ) : (
              <video
                ref={video}
                src="/media/01-hero-curtain.mp4"
                poster="/media/01-hero-curtain-start.webp"
                width={720}
                height={1280}
                muted
                playsInline
                autoPlay
                preload="auto"
                aria-label={h.videoAlt}
                disablePictureInPicture
                onError={() => setFallback(true)}
              />
            )}
          </Mirror>
        </div>
      </div>
    </section>
  )
}
