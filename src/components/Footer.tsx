import { content } from '../content'

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap footer__inner">
        <div>
          <img className="footer__logo" src="/media/00-logo-light.webp" alt={content.name} width={392} height={235} loading="lazy" />
          <p className="footer__hindi" lang="hi" style={{ margin: '.75rem 0 0' }}>{content.nameHindi}</p>
        </div>
        <div className="t-small" style={{ display: 'grid', gap: '.25rem' }}>
          <div className="footer__list">
            <a className="link" href={content.instagram.url} target="_blank" rel="noopener">{content.footer.instagram} {content.instagram.handle}</a>
            <a className="link" href={content.phone.href}>{content.phone.display}</a>
          </div>
          <p style={{ margin: 0 }}>{content.address.lines.join(', ')}</p>
        </div>
        {content.isDemo && <p className="footer__notice t-small" style={{ margin: 0, maxWidth: '26rem' }}>{content.footer.demoNotice}</p>}
      </div>
    </footer>
  )
}
