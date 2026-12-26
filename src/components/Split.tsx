import { Fragment } from 'react'

/** Removes the *accent* markers, for plain text uses such as labels. */
export const plain = (text: string) => text.replace(/\*/g, '')

/**
 * Splits text into masked words so headlines can rise word by word.
 * Words between *asterisks* are set in dark pink. Screen readers get the plain text.
 */
export function Split({ text }: { text: string }) {
  let accent = false
  const words = text.split(' ').map((raw) => {
    const starts = raw.startsWith('*')
    const ends = raw.endsWith('*')
    if (starts) accent = true
    const w = { word: raw.replace(/\*/g, ''), accent }
    if (ends) accent = false
    return w
  })
  return (
    <>
      <span className="sr-only">{plain(text)}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className={`wd${w.accent ? ' is-accent' : ''}`}><span>{w.word}</span></span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </>
  )
}
