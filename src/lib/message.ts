import { content, type MenuItemId } from '../content'

const ALL_ITEMS = content.menu.groups.flatMap((g) => g.items)

function list(parts: string[]) {
  if (parts.length <= 1) return parts.join('')
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export interface PlanChoice {
  items: MenuItemId[]
  when: string | null
  experience: string | null
  name: string
}

/** Builds the visitor's DM. Starts with PEARL, the word their offer asks for. */
export function buildMessage({ items, when, experience, name }: PlanChoice) {
  const p = content.planner
  const clean = name.replace(/\s+/g, ' ').trim().slice(0, 40)
  const parts: string[] = ['PEARL.']
  parts.push(clean ? `Hi, I'm ${clean}.` : 'Hi.')

  const chosen = ALL_ITEMS.filter((i) => items.includes(i.id)).map((i) => i.inMessage)
  parts.push(chosen.length ? `I'd like to try ${list(chosen)}.` : "I'd like to try a free trial class.")

  const w = p.when.find((o) => o.id === when)?.phrase
  const e = p.experience.find((o) => o.id === experience)?.phrase
  if (w && e) parts.push(`${w}, and ${e}.`)
  else if (w) parts.push(`${w}.`)
  else if (e) parts.push(`${cap(e)}.`)

  parts.push("What's available?")
  return parts.join(' ')
}
