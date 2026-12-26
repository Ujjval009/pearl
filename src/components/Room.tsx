import { content } from '../content'
import { LoopVideo } from './LoopVideo'
import { Mirror } from './Mirror'
import { Split } from './Split'

export function Room() {
  const r = content.room
  return (
    <section className="room lace-top lace-bottom" aria-labelledby="room-title" data-room>
      <div className="wrap grid12 room__grid">
        <div className="room__intro">
          <h2 id="room-title" className="t-section" data-lines><Split text={r.title} /></h2>
          <p className="lead measure" style={{ marginTop: '1.25rem' }} data-fade>{r.text}</p>
        </div>
        <figure className="room__day" data-mirror-in>
          <Mirror ratio="9 / 16" glow={0.85}>
            <LoopVideo
              src="/media/05-room-day.mp4"
              poster="/media/05-room-day.webp"
              alt={r.dayAlt}
              width={720}
              height={1280}
              label="studio daylight video"
            />
          </Mirror>
          <figcaption className="t-small">{r.dayLabel}</figcaption>
        </figure>
        <figure className="room__evening" data-mirror-in>
          <Mirror ratio="1086 / 1448" glow={0.9} className="mirror--pink">
            <div className="mirror__media is-parallax" data-inner-parallax>
              <img src="/media/06-room-evening.webp" alt={r.eveningAlt} width={1086} height={1448} loading="lazy" decoding="async" />
            </div>
          </Mirror>
          <figcaption className="t-small" style={{ textAlign: 'right' }}>{r.eveningLabel}</figcaption>
        </figure>
      </div>
    </section>
  )
}
