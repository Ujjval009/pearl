import { useEffect, useRef, useState } from 'react'
import { content, type MenuGroup, type MenuGroupId, type MenuItemId } from '../content'
import { DESKTOP, useMedia } from '../lib/media'
import { LoopVideo } from './LoopVideo'
import { Mirror } from './Mirror'
import { Split } from './Split'

function GroupMedia({ g, active = true }: { g: MenuGroup; active?: boolean }) {
  const m = g.media
  if (m.kind === 'video' && m.poster) {
    return <LoopVideo src={m.src} poster={m.poster} alt={m.alt} width={m.width} height={m.height} active={active} label="steam room video" />
  }
  return <img src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" />
}

export function Menu({ onAsk }: { onAsk: (id: MenuItemId) => void }) {
  const m = content.menu
  const desktop = useMedia(DESKTOP)
  const [active, setActive] = useState<MenuGroupId>('move')
  const groupRefs = useRef<Record<string, HTMLDivElement | null>>({})

  // The group crossing the middle of the screen decides what the mirror shows.
  useEffect(() => {
    if (!desktop) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.group as MenuGroupId)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    Object.values(groupRefs.current).forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [desktop])

  return (
    <section className="menu" id="classes" aria-labelledby="menu-title">
      <div className="wrap grid12">
        <div className="menu__head">
          <h2 id="menu-title" className="t-section" data-lines><Split text={m.title} /></h2>
          <p className="lead muted" style={{ marginTop: '1rem' }} data-fade>{m.text}</p>
        </div>

        <div className="menu__list">
          {m.groups.map((g) => (
            <div
              key={g.id}
              className="menu__group"
              data-group={g.id}
              ref={(el) => { groupRefs.current[g.id] = el }}
            >
              <h3 className="menu__group-title" data-fade>{g.title}</h3>
              {!desktop && (
                <div className="menu__group-media">
                  <Mirror ratio="4 / 5" glow={0.8}>
                    <div className="mirror__media">
                      <GroupMedia g={g} />
                    </div>
                  </Mirror>
                </div>
              )}
              <div>
                {g.items.map((item) => (
                  <div key={item.id} className="menu__row" data-fade>
                    <h4 className="menu__name t-menu">{item.name}</h4>
                    <p className="menu__line">{item.line}</p>
                    <a
                      className="link menu__ask"
                      href="#plan"
                      onClick={() => onAsk(item.id)}
                      aria-label={`${m.ask}: ${item.name}`}
                    >
                      {m.ask}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {desktop && (
          <div className="menu__aside">
            <div className="menu__sticky">
              <Mirror ratio="9 / 16" glow={0.9}>
                <div className="menu__stack">
                  {m.groups.map((g) => (
                    <div
                      key={g.id}
                      className={`menu__layer ${active === g.id ? 'is-active' : ''}`}
                      aria-hidden={active !== g.id}
                    >
                      <GroupMedia g={g} active={active === g.id} />
                    </div>
                  ))}
                </div>
              </Mirror>
              <p className="menu__caption t-small" aria-hidden="true">
                {m.groups.find((g) => g.id === active)?.title}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
