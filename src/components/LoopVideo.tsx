import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../lib/media'

interface LoopVideoProps {
  src: string
  poster: string
  alt: string
  width: number
  height: number
  /** Extra gate, e.g. only play while this layer of the menu mirror is showing */
  active?: boolean
  label: string
  className?: string
}

/**
 * Muted, looping, silent clip. Loads and plays only near the screen, pauses off screen.
 * With reduced motion it is just the poster.
 */
export function LoopVideo({ src, poster, alt, width, height, active = true, label, className = '' }: LoopVideoProps) {
  const reduced = useReducedMotion()
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    const el = wrap.current
    if (!el || reduced) return
    const nearIO = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true) }, { rootMargin: '400px 0px' })
    const visIO = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 })
    nearIO.observe(el)
    visIO.observe(el)
    return () => { nearIO.disconnect(); visIO.disconnect() }
  }, [reduced])

  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    v.setAttribute('muted', '')
    if (near && visible && active && !userPaused) {
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [near, visible, active, userPaused])

  if (reduced) {
    return (
      <div className={`loopvid ${className}`}>
        <img src={poster} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </div>
    )
  }

  const paused = userPaused
  return (
    <div className={`loopvid ${className}`} ref={wrap}>
      <video
        ref={video}
        src={near ? src : undefined}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        disablePictureInPicture
      />
      <button
        type="button"
        className="loopvid__btn"
        onClick={() => setUserPaused((p) => !p)}
        aria-label={paused ? `Play ${label}` : `Pause ${label}`}
        tabIndex={active ? 0 : -1}
      >
        {paused ? (
          <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M1 1 L13 8 L1 15 Z" fill="currentColor" /></svg>
        ) : (
          <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><rect x="0" y="0" width="4" height="14" rx="1" fill="currentColor" /><rect x="8" y="0" width="4" height="14" rx="1" fill="currentColor" /></svg>
        )}
      </button>
    </div>
  )
}
