import { content } from '../content'
import { Drape } from './Drape'
import { Split, plain } from './Split'

export function Words() {
  return (
    <section className="words" aria-label={content.words.map((w) => plain(w.text)).join(" ")}>
      <div className="wrap">
        {content.words.map((w, i) => (
          <div key={w.src} className={`grid12 words__row ${i % 2 === 1 ? 'is-reversed' : ''}`}>
            <div className="words__photo">
              <Drape parallax>
                <img src={w.src} alt={w.alt} width={1080} height={448} loading="lazy" decoding="async" />
              </Drape>
            </div>
            <div className="words__text">
              <p className="t-section" data-lines>
                <Split text={w.text} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
