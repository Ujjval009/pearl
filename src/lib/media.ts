import { useSyncExternalStore } from 'react'

const subscribers = new Map<string, (cb: () => void) => () => void>()

function subscribeTo(query: string) {
  let fn = subscribers.get(query)
  if (fn) return fn
  fn = (cb: () => void) => {
    const mql = window.matchMedia(query)
    mql.addEventListener('change', cb)
    return () => mql.removeEventListener('change', cb)
  }
  subscribers.set(query, fn)
  return fn
}

/** SSR-safe media query. The server (and hydration) always sees `serverValue`. */
export function useMedia(query: string, serverValue = false) {
  return useSyncExternalStore(
    subscribeTo(query),
    () => window.matchMedia(query).matches,
    () => serverValue,
  )
}

export const REDUCED = '(prefers-reduced-motion: reduce)'
export const DESKTOP = '(min-width: 900px)'

export const useReducedMotion = () => useMedia(REDUCED)

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED).matches
}
