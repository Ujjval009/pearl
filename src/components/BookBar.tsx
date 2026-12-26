import { useEffect, useState } from 'react'
import { content } from '../content'

/** Phones only: appears after the hero, hides while the invitation or planner is on screen. */
export function BookBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const blockers = ['invitation', 'plan'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!hero) return
    let pastHero = false
    const blocking = new Set<Element>()
    const update = () => setVisible(pastHero && blocking.size === 0)
    const heroIO = new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting && e.boundingClientRect.top < 0
      update()
    })
    const blockIO = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? blocking.add(e.target) : blocking.delete(e.target)
      update()
    })
    heroIO.observe(hero)
    blockers.forEach((b) => blockIO.observe(b))
    return () => { heroIO.disconnect(); blockIO.disconnect() }
  }, [])

  return (
    <div className={`bookbar ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>
      <a className="btn btn-primary" href="#invitation" tabIndex={visible ? 0 : -1}>
        <span className="pearl-dot" aria-hidden="true" />
        {content.bookBar}
      </a>
    </div>
  )
}
