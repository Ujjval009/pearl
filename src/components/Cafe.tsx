import { content } from '../content'
import { Drape } from './Drape'
import { Split } from './Split'

export function Cafe() {
  const c = content.cafe
  return (
    <section className="cafe" aria-labelledby="cafe-title">
      <div className="wrap grid12 cafe__grid">
        <div className="cafe__photo">
          <Drape>
            <img src="/media/10-cafe-evening.webp" alt={c.alt} width={1086} height={1448} loading="lazy" decoding="async" />
          </Drape>
        </div>
        <div className="cafe__text">
          <h2 id="cafe-title" className="t-section" data-lines><Split text={c.title} /></h2>
          <p className="lead muted measure" style={{ marginTop: '1.25rem' }} data-fade>{c.text}</p>
        </div>
      </div>
    </section>
  )
}
