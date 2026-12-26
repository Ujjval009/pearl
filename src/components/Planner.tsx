import { useEffect, useRef, useState } from 'react'
import { content, type MenuItemId } from '../content'
import { buildMessage } from '../lib/message'
import { Split } from './Split'

interface PlannerProps {
  items: MenuItemId[]
  setItems: (fn: (prev: MenuItemId[]) => MenuItemId[]) => void
}

export function Planner({ items, setItems }: PlannerProps) {
  const p = content.planner
  const all = content.menu.groups.flatMap((g) => g.items)
  const [when, setWhen] = useState<string | null>(null)
  const [experience, setExperience] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [pulse, setPulse] = useState(0)
  const msgRef = useRef<HTMLParagraphElement>(null)

  const message = buildMessage({ items, when, experience, name })
  useEffect(() => { setPulse((n) => n + 1); setStatus('') }, [message])

  const toggle = (id: MenuItemId) =>
    setItems((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const whatsapp = content.whatsapp
  const waHref = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}` : null

  const selectMessage = () => {
    const el = msgRef.current
    if (!el) return
    const range = document.createRange()
    range.selectNodeContents(el)
    const sel = window.getSelection()
    sel?.removeAllRanges()
    sel?.addRange(range)
  }

  const copyAndOpen = () => {
    // Open the chat inside the click so it is not blocked as a pop-up.
    window.open(content.instagram.dm, '_blank', 'noopener')
    const done = () => setStatus(p.copied)
    const fail = () => { selectMessage(); setStatus(p.copyFailed) }
    try {
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(message).then(done, fail)
      else fail()
    } catch { fail() }
  }

  return (
    <section className="plan" id="plan" aria-labelledby="plan-title">
      <div className="wrap grid12 plan__grid">
        <div className="plan__head">
          <h2 id="plan-title" className="t-section" data-lines><Split text={p.title} /></h2>
          <p className="lead muted measure" style={{ marginTop: '1rem' }} data-fade>{p.text}</p>
        </div>

        <form className="plan__form" onSubmit={(e) => e.preventDefault()} data-fade>
          <fieldset>
            <legend>{p.qTry}</legend>
            <span className="hint t-small muted">{p.qTryHint}</span>
            <div className="chips">
              {all.map((i) => (
                <button key={i.id} type="button" className="chip" aria-pressed={items.includes(i.id)} onClick={() => toggle(i.id)}>
                  <span className="chip__dot" aria-hidden="true" />
                  {i.name}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{p.qWhen}</legend>
            <div className="chips">
              {p.when.map((o) => (
                <button key={o.id} type="button" className="chip" aria-pressed={when === o.id} onClick={() => setWhen(when === o.id ? null : o.id)}>
                  <span className="chip__dot" aria-hidden="true" />
                  {o.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{p.qExperience}</legend>
            <div className="chips">
              {p.experience.map((o) => (
                <button key={o.id} type="button" className="chip" aria-pressed={experience === o.id} onClick={() => setExperience(experience === o.id ? null : o.id)}>
                  <span className="chip__dot" aria-hidden="true" />
                  {o.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label className="q" htmlFor="plan-name">
              {p.qName} <span className="t-small muted" style={{ fontFamily: 'var(--font-body)' }}>({p.optional})</span>
            </label>
            <input
              id="plan-name"
              className="field"
              type="text"
              autoComplete="given-name"
              maxLength={40}
              placeholder={p.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </form>

        <div className="plan__preview" data-fade>
          <div className="note">
            <p className="note__label" id="plan-preview-label">{p.previewLabel}</p>
            <p className="note__msg" ref={msgRef} aria-labelledby="plan-preview-label">
              <span key={pulse} className="note__text">{message}</span>
              <span className="caret" aria-hidden="true" />
            </p>
            <div className="note__actions">
              {waHref ? (
                <a className="btn btn-primary" href={waHref} target="_blank" rel="noopener">{p.buttonWhatsapp}</a>
              ) : (
                <button type="button" className="btn btn-primary" onClick={copyAndOpen}>
                  <span className="pearl-dot" aria-hidden="true" />
                  {p.button}
                </button>
              )}
              <p className="note__status" role="status">{status}</p>
              <p className="t-small" style={{ margin: 0 }}>
                {p.call} <a className="link" href={content.phone.href}>{content.phone.display}</a>
              </p>
              <p className="t-small muted" style={{ margin: 0 }}>{p.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
