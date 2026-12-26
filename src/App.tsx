import { useCallback, useEffect, useState } from 'react'
import type { MenuItemId } from './content'
import { setupScrollMotion } from './lib/scroll'
import { BookBar } from './components/BookBar'
import { Cafe } from './components/Cafe'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Invitation } from './components/Invitation'
import { Menu } from './components/Menu'
import { PearlWall } from './components/PearlWall'
import { Planner } from './components/Planner'
import { Room } from './components/Room'
import { Visit } from './components/Visit'
import { Words } from './components/Words'

export function App() {
  const [items, setItems] = useState<MenuItemId[]>([])

  useEffect(() => setupScrollMotion(), [])

  // "Ask about this" preselects the item in the planner. The link itself scrolls to #plan.
  const onAsk = useCallback((id: MenuItemId) => {
    setItems((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Words />
        <Room />
        <Menu onAsk={onAsk} />
        <Cafe />
        <Invitation />
        <Planner items={items} setItems={setItems} />
        <PearlWall />
        <Visit />
      </main>
      <Footer />
      <BookBar />
    </>
  )
}
