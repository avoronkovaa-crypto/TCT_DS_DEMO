import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type ComponentType } from 'react'
import { Sidebar, type Page } from './components/Sidebar'
import { Dashboard } from './screens/Dashboard'
import { Landing } from './screens/Landing'
import { Settings } from './screens/Settings'
import { VehicleDetail, VehicleDetailV2 } from './screens/VehicleDetail'
import { VehicleList } from './screens/VehicleList'

const subscribe = (onChange: () => void) => {
  addEventListener('hashchange', onChange)
  return () => removeEventListener('hashchange', onChange)
}

// ponytail: hash routing for a handful of static screens; add a router library
// when URLs need parameters.
// The optional third value styles <main>, for frames that are not on the default background.
function route(hash: string): [Page, ComponentType, string?] {
  if (hash === '#/vehicles') return ['Vehicles', VehicleList]
  // Only GE-482-KT has a detail frame, and only its name links here.
  if (hash === '#/vehicles/GE-482-KT') return ['Vehicles', VehicleDetail]
  if (hash === '#/vehicles/GE-482-KT/v2') return ['Vehicles', VehicleDetailV2, 'self-stretch bg-[var(--color-bg-subtle)]']
  if (hash === '#/settings') return ['Settings', Settings]
  return ['Dashboard', Dashboard]
}

// The blocks that enter one by one: the main column's own children, except that a layout wrapper
// holding panels (a grid of cards) hands over to its children, so each panel enters on its own.
// Anything not shown (a closed dialog) is skipped, so it doesn't take a place in the order.
function entranceItems(parent: Element): Element[] {
  return [...parent.children].flatMap((el) => {
    if (getComputedStyle(el).display === 'none') return []
    return el.classList.contains('card') || !el.querySelector('.card') ? [el] : entranceItems(el)
  })
}

export function App() {
  const hash = useSyncExternalStore(subscribe, () => location.hash)
  const [page, Screen, mainClass = ''] = route(hash)
  const main = useRef<HTMLElement>(null)

  // Every page enters the same way: its blocks rise in reading order, 40ms apart (the CSS lives in
  // index.css). Tagged before the first paint, so nothing flashes in first.
  useLayoutEffect(() => {
    if (!main.current) return
    entranceItems(main.current).forEach((el, i) => {
      el.setAttribute('data-enter', '')
      ;(el as HTMLElement).style.setProperty('--enter', String(Math.min(i, 8)))
    })
  }, [hash])

  useEffect(() => {
    // Braces matter: scrollTo can return a Promise, which React would call as cleanup.
    scrollTo(0, 0)
  }, [hash])

  // The landing page has no sidebar and no padded <main>.
  if (hash === '#/landing') return <Landing />

  return (
    <div className="flex min-h-screen items-start">
      {/* Satin light background behind every page. */}
      <div className="wave-bg" aria-hidden="true">
        <div className="wave-shapes">
          <div className="wave wave-b" />
          <div className="wave wave-a" />
        </div>
        <div className="wave-grain" />
      </div>
      <Sidebar current={page} />
      <main ref={main} className={`flex min-w-0 flex-1 flex-col gap-[var(--space-600)] p-[var(--space-800)] ${mainClass}`}>
        {/* Keyed by page, so a page switch mounts fresh blocks and the entrance plays again. */}
        <Screen key={hash} />
      </main>
    </div>
  )
}
