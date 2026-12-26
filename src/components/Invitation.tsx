import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { content } from '../content'
import { prefersReducedMotion } from '../lib/media'
import { Bow, EnvelopeBack, EnvelopeFront, FlapFront, FlapInner, Lace, Seal } from './Ornaments'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

type State = 'open' | 'closed' | 'opening'

// Closed pose, in percentages of each element's own size, so nothing needs measuring.
const CLOSED_STAGE = { x: 0, y: 0, yPercent: -27.1, rotation: -2 }
const CLOSED_CARD = { x: 0, y: 0, yPercent: 46.4, scale: 0.47, rotation: 0, zIndex: 2 }

// Fixed scatter for the little pearls that spill out when the card settles.
const PEARLS = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.35
  const d = 0.55 + ((i * 37) % 10) / 22
  return { x: Math.cos(a) * d * 62, y: Math.sin(a) * d * 46 - 10, s: 0.5 + ((i * 53) % 10) / 12 }
})

export function Invitation() {
  const inv = content.invitation
  const [state, setState] = useState<State>('open')
  const opened = useRef(false)
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const flap = useRef<HTMLDivElement>(null)
  const seal = useRef<HTMLDivElement>(null)
  const under = useRef<HTMLDivElement>(null)
  const pearls = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  // Server HTML is open. With motion allowed, close it before the first paint.
  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    gsap.set(stage.current, CLOSED_STAGE)
    gsap.set(card.current, CLOSED_CARD)
    gsap.set(flap.current, { rotationX: 0, zIndex: 4 })
    setState('closed')
  }, [])

  const finish = useCallback((moveFocus: boolean) => {
    gsap.set([stage.current, card.current, flap.current, seal.current, under.current], { clearProps: 'all' })
    setState('open')
    if (moveFocus) requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
  }, [])

  const open = useCallback(
    (moveFocus: boolean) => {
      if (opened.current) return
      opened.current = true
      if (prefersReducedMotion()) { finish(moveFocus); return }
      setState('opening')
      const safety = window.setTimeout(() => finish(moveFocus), 4000)
      try {
        const tl = gsap.timeline({
          onComplete: () => { window.clearTimeout(safety); finish(moveFocus) },
        })
        // 1. Seal presses in, then fades with the flap. 0.25s
        tl.to(seal.current, { scale: 0.94, duration: 0.12, ease: 'power2.in' }, 0)
          .to(seal.current, { opacity: 0, duration: 0.2, ease: 'power1.out' }, 0.12)
          .to(under.current, { opacity: 0, y: 8, duration: 0.3 }, 0)
          // 2. Flap rotates open from the top. 0.6s
          .to(flap.current, { rotationX: 180, duration: 0.6, ease: 'power2.inOut' }, 0.2)
          // ... swap depth once it passes 90 degrees
          .set(flap.current, { zIndex: 1 }, 0.5)
          // 3. Card slides up out of the envelope. 0.7s
          .to(card.current, { yPercent: 6, scale: 0.6, duration: 0.7, ease: 'power3.out' }, 0.72)
          .to(stage.current, { yPercent: 0, rotation: -2, duration: 1.05, ease: 'power3.inOut' }, 0.72)
          // 4. Card settles in front at full size, rotation back to 0. 0.35s
          .set(card.current, { zIndex: 5 }, 1.42)
          .to(card.current, { yPercent: 0, scale: 1, rotation: 2, duration: 0.35, ease: 'power2.out' }, 1.42)
        const dots = pearls.current?.children
        const unit = (stage.current?.offsetWidth ?? 400) / 100
        if (dots) {
          tl.fromTo(
            dots,
            { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 0.3, opacity: 0 },
            {
              x: (i) => PEARLS[i].x * unit,
              y: (i) => PEARLS[i].y * unit,
              scale: (i) => PEARLS[i].s,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.015,
            },
            1.38,
          ).to(dots, { opacity: 0, duration: 0.6, ease: 'power1.in', stagger: 0.015 }, 2.0)
        }
      } catch {
        window.clearTimeout(safety)
        finish(moveFocus)
      }
    },
    [finish],
  )

  // Opens by itself if the section has been 60% visible for 2.5 seconds. Focus stays put.
  useEffect(() => {
    const el = section.current
    if (!el) return
    let timer = 0
    const io = new IntersectionObserver(
      ([e]) => {
        const enough = e.intersectionRatio >= 0.6 || e.intersectionRect.height >= window.innerHeight * 0.6
        if (enough && !opened.current) {
          if (!timer) timer = window.setTimeout(() => open(false), 2500)
        } else if (timer) {
          window.clearTimeout(timer)
          timer = 0
        }
      },
      { threshold: [0, 0.3, 0.6, 0.8, 1] },
    )
    io.observe(el)
    return () => { io.disconnect(); window.clearTimeout(timer) }
  }, [open])

  const isOpen = state === 'open'

  return (
    <section className="invite lace-top lace-bottom" id="invitation" ref={section} aria-label="Your invitation">
      <div className="invite__pattern" aria-hidden="true" />
      <div className="invite__inner">
        <div className="stage" ref={stage} data-state={state}>
          <div className="env">
            <span className="env__shadow" aria-hidden="true" />
            <EnvelopeBack />
            <EnvelopeFront />
            <div className="env__flap" ref={flap} aria-hidden="true">
              <FlapFront />
              <FlapInner />
              <div className="seal" ref={seal}>
                <Seal />
              </div>
            </div>
            <button
              type="button"
              className="env__hit"
              aria-expanded={isOpen}
              aria-controls="invite-card"
              aria-label={inv.prompt}
              tabIndex={isOpen ? -1 : 0}
              onClick={() => open(true)}
            />
          </div>

          <div className="card" id="invite-card" ref={card} inert={!isOpen}>
            <Lace />
            <div className="card__body">
              <p className="card__brand">PEARL PILATES<br /><span style={{ letterSpacing: '.08em', fontSize: '.85em' }}>&amp; Wellness</span></p>
              <h2 ref={heading} tabIndex={-1}>
                <span className="card__script">{inv.script}</span>
                <span className="card__title">{inv.title}</span>
              </h2>
              <Bow />
              <ol className="card__steps">
                {inv.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
              <a className="btn btn-primary card__cta" href={content.instagram.dm} target="_blank" rel="noopener">
                {inv.cta}
              </a>
              <a className="link card__after" href="#plan">{inv.after}</a>
            </div>
          </div>

          <div className="pearls" ref={pearls} aria-hidden="true">
            {PEARLS.map((_, i) => <i key={i} />)}
          </div>
        </div>

        <div className={`invite__under ${isOpen ? 'is-open' : ''}`} ref={under} aria-hidden="true" onClick={() => open(true)}>
          <p className="invite__prompt">{inv.prompt}</p>
        </div>
      </div>
    </section>
  )
}
