import { content } from '../content'
import { Drape } from './Drape'
import { Split } from './Split'

export function PearlWall() {
  const w = content.wall
  return (
    <section className="wall lace-top lace-bottom" style={{ "--lace-bottom": "var(--color-wine)" } as React.CSSProperties} aria-labelledby="wall-title">
      <div className="wrap grid12 wall__grid">
        <div className="wall__photo">
          <Drape>
            <img src="/media/12-pearl-wall.webp" alt={w.wallAlt} width={1086} height={1448} loading="lazy" decoding="async" />
          </Drape>
        </div>
        <div className="wall__side">
          <h2 id="wall-title" className="t-section" data-lines><Split text={w.title} /></h2>
          <p className="lead muted measure" style={{ marginTop: '1.25rem' }} data-fade>{w.text}</p>
          <div className="wall__shelf">
            <Drape>
              <img src="/media/13-props-shelf.webp" alt={w.shelfAlt} width={640} height={1140} loading="lazy" decoding="async" />
            </Drape>
          </div>
        </div>
      </div>
    </section>
  )
}
