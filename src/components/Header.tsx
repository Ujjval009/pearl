import { useEffect, useRef, useState } from 'react'
import { content } from '../content'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty('--progress', String(max > 0 ? Math.min(1, y / max) : 0))
      setScrolled(y > 8)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 640)
        last = y
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <header
      className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="wrap header__inner">
        <a href="#top" aria-label={`${content.name}, back to top`}>
          <img className="header__logo" src="/media/00-logo-dark.webp" alt="" width={392} height={235} />
        </a>
        <nav className="header__nav" aria-label="Main">
          <a className="header__link" href="#classes">{content.nav.classes}</a>
          <a className="header__link" href="#visit">{content.nav.visit}</a>
          <a className="btn btn-primary btn-small" href="#invitation">{content.nav.trial}</a>
        </nav>
      </div>
      <div className="header__progress" ref={bar} aria-hidden="true" />
    </header>
  )
}
