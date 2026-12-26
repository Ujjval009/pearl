import type { ReactNode } from 'react'

/** A photo behind two sheer curtain panels that part as it scrolls into view. */
export function Drape({ children, className = '', parallax = false }: { children: ReactNode; className?: string; parallax?: boolean }) {
  return (
    <div className={`drape ${className}`} data-drape data-parallax={parallax || undefined}>
      {children}
      <span className="drape__panel drape__panel--l" aria-hidden="true" />
      <span className="drape__panel drape__panel--r" aria-hidden="true" />
    </div>
  )
}
