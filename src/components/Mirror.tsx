import type { CSSProperties, ReactNode, Ref } from 'react'
import { Crest } from './Ornaments'

interface MirrorProps {
  children: ReactNode
  /** CSS aspect-ratio of the glass, e.g. "9 / 16" */
  ratio?: string
  className?: string
  crest?: boolean
  glow?: number
  glowRef?: Ref<HTMLSpanElement>
  frameProps?: Record<string, string | boolean | undefined>
  style?: CSSProperties
}

/**
 * The studio mirror: tall, rounded corners about 12% of its width,
 * a small gold crest on top and a glowing rim.
 */
export function Mirror({ children, ratio, className = '', crest = true, glow = 0.8, glowRef, frameProps, style }: MirrorProps) {
  return (
    <div className={`mirror ${className}`} style={style}>
      <div className="mirror__body" style={{ paddingTop: crest ? '10cqi' : undefined }}>
        <div style={{ position: 'relative' }}>
          {crest && <Crest />}
          <div className="mirror__frame" style={ratio ? ({ '--ratio': ratio } as CSSProperties) : undefined} {...frameProps}>
            {children}
            <span className="mirror__bevel" aria-hidden="true" />
          </div>
          <span className="mirror__glow" aria-hidden="true" ref={glowRef} style={{ opacity: glow }} />
        </div>
      </div>
    </div>
  )
}
