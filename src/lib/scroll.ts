import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './media'

declare global {
  interface Window { __pearlMotion?: boolean }
}

/**
 * Quiet scroll choreography: words rise out of a mask, sheer curtains part over photos,
 * mirrors settle, the room warms from day to night. Off entirely with reduced motion.
 */
export function setupScrollMotion(): () => void {
  const root = document.documentElement
  if (prefersReducedMotion()) { root.classList.remove('motion'); return () => {} }
  window.__pearlMotion = true
  if (!root.classList.contains('motion')) return () => {}

  gsap.registerPlugin(ScrollTrigger)

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
      const parts = el.querySelectorAll('.wd > span, .ln > span')
      gsap.to(parts, {
        y: 0, duration: 1.15, ease: 'power4.out', stagger: 0.055,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    ScrollTrigger.batch('[data-fade]', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.09, overwrite: true }),
    })

    ScrollTrigger.batch('[data-mirror-in]', {
      start: 'top 90%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: 'expo.out', stagger: 0.15, overwrite: true }),
    })

    // Sheer curtains part over each square photo
    gsap.utils.toArray<HTMLElement>('[data-drape]').forEach((el) => {
      const l = el.querySelector('.drape__panel--l')
      const r = el.querySelector('.drape__panel--r')
      const img = el.querySelector('img')
      const parallax = el.hasAttribute('data-parallax')
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
      tl.to(l, { xPercent: -101, duration: 1.6, ease: 'expo.inOut' }, 0)
        .to(r, { xPercent: 101, duration: 1.6, ease: 'expo.inOut' }, 0)
        .to([l, r], { opacity: 0, duration: 0.6, ease: 'power1.in' }, 0.9)
      if (img && !parallax) tl.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, 0.15)
    })

    // Gentle drift of the picture inside its frame
    gsap.utils.toArray<HTMLElement>('[data-parallax] > img, [data-inner-parallax]').forEach((img) => {
      const frame = img.parentElement as HTMLElement
      const isInner = img.hasAttribute('data-inner-parallax')
      gsap.fromTo(
        img,
        { yPercent: isInner ? -4 : -5, scale: isInner ? 1 : 1.12 },
        {
          yPercent: isInner ? 4 : 5, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      )
    })

    // Gold by day, pink by night: the room's paper warms as you scroll through it
    const room = document.querySelector<HTMLElement>('[data-room]')
    if (room) {
      gsap.fromTo(
        room,
        { backgroundColor: '#F6DFE2' },
        {
          backgroundColor: '#EFC3CB', ease: 'none',
          scrollTrigger: { trigger: room, start: 'top 40%', end: 'bottom 60%', scrub: true },
        },
      )
    }
  })

  const refresh = () => ScrollTrigger.refresh()
  document.fonts?.ready.then(refresh)
  const t = window.setTimeout(refresh, 400)
  window.addEventListener('load', refresh, { once: true })

  return () => {
    window.clearTimeout(t)
    ctx.revert()
  }
}
