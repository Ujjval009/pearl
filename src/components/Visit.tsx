import { content } from '../content'
import { Mirror } from './Mirror'

export function Visit() {
  const v = content.visit
  const r = content.rating
  return (
    <section className="visit on-dark" id="visit" aria-labelledby="visit-title">
      <div className="wrap grid12 visit__grid">
        <div className="visit__main">
          <h2 id="visit-title" data-fade>{v.title}</h2>
          <address>
            <p className="visit__address" data-lines style={{ margin: 0 }}>
              {content.address.lines.map((l, i) => (
                <span key={l} className="ln"><span style={{ transitionDelay: `${i * 80}ms` }}>{l}</span></span>
              ))}
            </p>
          </address>
          <div className="visit__actions" data-fade>
            <a className="btn btn-primary" href={content.directionsUrl} target="_blank" rel="noopener">{v.directions}</a>
            <a className="btn btn-ghost" href={content.phone.href}>{v.call}</a>
            <a className="btn btn-ghost" href={content.instagram.dm} target="_blank" rel="noopener">{v.message}</a>
          </div>
          <div className="visit__meta t-small" data-fade>
            {r && (
              <p style={{ margin: 0 }}>
                <a className="link" href={content.googleListingUrl} target="_blank" rel="noopener">{v.ratingLine(r)}</a>
              </p>
            )}
            {content.hours && <p style={{ margin: 0 }}>{v.hoursLabel}: {content.hours}</p>}
            {content.email && (
              <p style={{ margin: 0 }}>
                {v.emailLabel}: <a className="link" href={`mailto:${content.email}`}>{content.email}</a>
              </p>
            )}
          </div>
        </div>
        <div className="visit__mirror" data-mirror-in>
          <Mirror ratio="9 / 16" glow={0.55}>
            <div className="mirror__media is-parallax" data-inner-parallax>
              <img src="/media/14-visit-mirror.webp" alt={v.mirrorAlt} width={720} height={1280} loading="lazy" decoding="async" />
            </div>
          </Mirror>
        </div>
      </div>
    </section>
  )
}
