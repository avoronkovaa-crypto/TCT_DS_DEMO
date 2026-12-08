// Landing page at #/landing. No Figma frame: built from the app's tokens, components
// and screens, with graphicalui.com's layout and motion as inspiration.
import { useState, type ComponentType, type CSSProperties, type ReactNode } from 'react'
import kpiFuel from '../assets/icons/kpi-fuel.svg'
import locationAccent from '../assets/icons/location-accent.svg'
import location from '../assets/icons/location.svg'
import maintenanceAccent from '../assets/icons/maintenance-accent.svg'
import dashboard from '../assets/icons/nav-dashboard.svg'
import drivers from '../assets/icons/nav-drivers.svg'
import fuel from '../assets/icons/nav-fuel.svg'
import invoices from '../assets/icons/nav-invoices.svg'
import maintenance from '../assets/icons/nav-maintenance.svg'
import vehiclesAccent from '../assets/icons/nav-vehicles-current.svg'
import vehicles from '../assets/icons/nav-vehicles.svg'
import plusSecondary from '../assets/icons/plus-secondary.svg'
import trendDown from '../assets/icons/trend-down.svg'
import vehicle from '../assets/icons/vehicle.svg'
import { Button, ButtonGroup } from '../components/Button'
import { KpiCard } from '../components/KpiCard'
import { ListItem } from '../components/ListItem'
import { Avatar, Sidebar, type Page } from '../components/Sidebar'
import { StatusBadge } from '../components/StatusBadge'
import { Dashboard } from './Dashboard'
import { VehicleDetail } from './VehicleDetail'
import { VehicleList } from './VehicleList'

const muted = 'text-[color:var(--color-fg-secondary)]'
const link = `type-body-medium ${muted}`
// Order of a hero block in the load sequence (see .landing-rise in index.css).
const rise = (order: number) => ({ '--rise': order }) as CSSProperties

// Each highlighted word in the hero cycles through its options on click.
const chips: (readonly [word: string, icon: string])[][] = [
  [['vehicle', vehiclesAccent], ['driver', drivers], ['site', locationAccent]],
  [['service', maintenanceAccent], ['inspection', maintenanceAccent], ['tire change', maintenanceAccent]],
  [['fuel costs', kpiFuel], ['downtime', trendDown], ['paperwork', invoices]],
]

function Chip({ options }: { options: (typeof chips)[number] }) {
  const [index, setIndex] = useState(0)
  const [word, icon] = options[index]
  return (
    <button
      type="button"
      onClick={() => setIndex((index + 1) % options.length)}
      // Baseline-aligned on the word, so it sits on the line like the rest of the sentence.
      className="inline-flex cursor-pointer items-baseline gap-[var(--space-200)] rounded-[var(--radius-300)] bg-[var(--color-bg-accent-subtle)] py-[var(--space-50)] pr-[var(--space-300)] pl-[var(--space-100)] text-[color:var(--color-fg-accent)] motion-safe:transition-[translate,scale] motion-safe:hover:-translate-y-[var(--space-50)] motion-safe:active:scale-95"
    >
      {/* Keyed on the option, so the icon pops and the word slides in on each change. */}
      <span
        key={`icon-${index}`}
        className="landing-pop flex size-8 -rotate-6 items-center justify-center self-center rounded-[var(--radius-200)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)]"
      >
        <img src={icon} alt="" width={20} height={20} />
      </span>
      <span key={`word-${index}`} className="landing-swap">
        {word}
      </span>
    </button>
  )
}

const screens: [label: string, page: Page, Screen: ComponentType][] = [
  ['Dashboard', 'Dashboard', Dashboard],
  ['Vehicles', 'Vehicles', VehicleList],
  ['Vehicle detail', 'Vehicles', VehicleDetail],
]

// The real screens at 75%: 1440 × 800 app pixels in a 1080 × 600 frame.
function Preview() {
  const [current, setCurrent] = useState(0)
  const [, page, Screen] = screens[current]
  return (
    <section aria-label="Product preview" className="landing-zoom flex flex-col items-center">
      <div className="card bg-[var(--color-bg-subtle)] p-[var(--space-200)]">
        <div inert aria-hidden className="card h-[600px] w-[1080px] overflow-hidden">
          {/* Keyed on the screen, so it fades in and the dashboard chart replays. */}
          <div key={current} className="landing-fade flex h-[800px] w-[1440px] items-start [zoom:0.75] [&>aside]:h-full">
            <Sidebar current={page} />
            {/* Same layout as App's <main>. */}
            <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-600)] p-[var(--space-800)]">
              <Screen />
            </div>
          </div>
        </div>
      </div>
      <div
        role="group"
        aria-label="Screen shown in the preview"
        className="relative -mt-[var(--space-1600)] flex gap-[var(--space-100)] rounded-[var(--radius-full)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)] p-[var(--space-100)]"
      >
        {screens.map(([label], index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
            className={`type-label-medium cursor-pointer rounded-[var(--radius-full)] px-[var(--space-400)] py-[var(--space-200)] transition-colors ${
              index === current
                ? 'bg-[var(--color-bg-accent)] text-[color:var(--color-fg-on-accent)]'
                : muted
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}

const features = [
  ['Vehicles', 'Every car, van and truck in one list, with its plate, driver, site and status.', vehicles],
  ['Maintenance', 'Services, inspections and tire changes, planned before they turn into alerts.', maintenance],
  ['Drivers', 'Who drives which vehicle, since when, and with which license.', drivers],
  ['Fuel', 'Fuel cost and consumption per vehicle, compared month over month.', fuel],
  ['Invoices', 'Garage and fuel invoices filed with the vehicle they belong to.', invoices],
  ['Locations', 'The last reported location of each vehicle, and the site it belongs to.', location],
]

const steps = [
  ['Add your vehicles', 'Enter each vehicle once: plate, model, contract and the site it works from.', vehicles],
  ['Set your thresholds', 'Choose when a service is due, in kilometers or days, and who gets the alert.', maintenance],
  ['Follow the numbers', 'Mileage, fuel and maintenance costs add up on one dashboard, month after month.', dashboard],
]

const questions = [
  ['Which vehicles can I track?', 'Cars, vans and light trucks, owned or leased. Each one keeps its contract, driver and maintenance history.'],
  ['How do maintenance alerts work?', 'You set a threshold, such as 1,000 km before the due date. When a vehicle crosses it, the site manager gets an alert.'],
  ['Does it work in CHF and kilometers?', 'Yes. Currency, distance unit and time zone are set once for your company in Settings.'],
  ['Who on my team can use it?', 'Fleet managers, site managers and accountants, each with the access their role needs.'],
]

// Cards built from the app's own components, laid on an arc at the bottom of the page.
const ribbon: ReactNode[] = [
  <KpiCard label="Active vehicles" value="1,248" icon={vehicle} trend="up" delta="+4.2%" />,
  <ul className="card p-[var(--space-500)]">
    <ListItem title="Renault Master L2H2" subtitle="GE-482-KT · Oil change, Dec 2" status="maintenance" />
  </ul>,
  <div className="card flex flex-wrap gap-[var(--space-200)] p-[var(--space-500)]">
    <StatusBadge status="active" />
    <StatusBadge status="maintenance" />
    <StatusBadge status="alert" />
    <StatusBadge status="outOfService" />
  </div>,
  <KpiCard label="Utilization rate" value="82%" icon={vehicle} trend="up" delta="+3.1%" />,
  <div className="card flex items-center gap-[var(--space-300)] p-[var(--space-500)]">
    <Avatar initials="CB" />
    <div>
      <p className="type-body-semibold">Camille Bertin</p>
      <p className={`type-caption-regular ${muted}`}>C1 license since 2024</p>
    </div>
  </div>,
  <KpiCard label="Fuel cost (month)" value="CHF 184,320" icon={kpiFuel} trend="down" delta="-1.8%" />,
  <ul className="card p-[var(--space-500)]">
    <ListItem title="Peugeot e-Expert" subtitle="VD-118-RS · Winter tires, Dec 4" status="alert" />
  </ul>,
]

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="landing-reveal type-display-medium max-w-[560px] text-center text-balance">{children}</h2>
}

export function Landing() {
  return (
    <div className="flex flex-col items-center gap-[var(--space-2400)] overflow-x-clip">
      <div className="flex w-full flex-col items-center gap-[var(--space-1600)]">
        <nav
          aria-label="Main"
          className="landing-rise flex gap-[var(--space-800)] self-end px-[var(--space-1000)] pt-[var(--space-600)]"
        >
          <a href="#/vehicles" className={link}>
            Vehicles
          </a>
          <a href="#/" className={link}>
            Open the app
          </a>
        </nav>

        <header className="flex flex-col items-center gap-[var(--space-1000)] text-center">
          <p
            style={rise(1)}
            className="landing-rise flex items-center gap-[var(--space-300)] rounded-[var(--radius-full)] border-[length:var(--border-width-200)] border-[var(--color-border-default)] py-[var(--space-200)] pr-[var(--space-600)] pl-[var(--space-200)]">
            <span className="type-heading-h2 flex size-10 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-bg-accent)] text-[color:var(--color-fg-on-accent)]">
              T
            </span>
            <span className="type-display-medium">Trajexo</span>
          </p>

          <h1 style={rise(2)} className="landing-rise type-display-large max-w-[720px]">
            One place to track every <Chip options={chips[0]} />, plan each <Chip options={chips[1]} />, and cut{' '}
            <Chip options={chips[2]} />.
          </h1>

          <div style={rise(3)} className="landing-rise flex flex-col items-center gap-[var(--space-600)]">
            <p className={`type-body-large ${muted}`}>Select a highlighted word to see another option.</p>
            <ButtonGroup>
              <Button variant="secondary" href="#/vehicles">
                Browse vehicles
              </Button>
              <Button href="#/">Open the dashboard</Button>
            </ButtonGroup>
          </div>
        </header>
      </div>

      <Preview />

      <section className="flex flex-col items-center gap-[var(--space-1600)]">
        <SectionTitle>Everything a fleet team needs.</SectionTitle>
        <ul className="grid max-w-[760px] grid-cols-2 gap-x-[var(--space-1600)] gap-y-[var(--space-1200)]">
          {features.map(([title, text, icon]) => (
            <li key={title} className="landing-reveal flex flex-col gap-[var(--space-600)]">
              <img src={icon} alt="" width={20} height={20} />
              <div className="flex flex-col gap-[var(--space-100)]">
                <h3 className="type-heading-h3">{title}</h3>
                <p className={`type-body-large ${muted}`}>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col items-center gap-[var(--space-1600)]">
        <SectionTitle>From the first van to the monthly report.</SectionTitle>
        <ol className="landing-reveal card grid w-[928px] grid-cols-3 divide-x divide-[var(--color-border-default)]">
          {steps.map(([title, text, icon]) => (
            <li key={title} className="flex flex-col gap-[var(--space-1000)] p-[var(--space-800)]">
              <img src={icon} alt="" width={20} height={20} />
              <div className="flex flex-col gap-[var(--space-100)]">
                <h3 className="type-heading-h3">{title}</h3>
                <p className={`type-body-regular ${muted}`}>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="landing-reveal flex w-[560px] flex-col items-center gap-[var(--space-600)] rounded-[var(--radius-400)] bg-[var(--color-bg-accent)] p-[var(--space-1200)] text-center text-[color:var(--color-fg-on-accent)]">
        <h2 className="type-display-medium">See your whole fleet in one view.</h2>
        <p className="type-body-large text-balance text-[color:var(--color-fg-on-accent-muted)]">
          Open the demo with 1,248 sample vehicles. No account needed.
        </p>
        <Button variant="secondary" href="#/">
          Open the dashboard
        </Button>
      </section>

      <section className="landing-reveal flex w-[616px] flex-col gap-[var(--space-800)]">
        <h2 className="type-display-medium text-center">Questions</h2>
        <div>
          {questions.map(([question, answer]) => (
            <details
              key={question}
              className="group border-b-[length:var(--border-width-100)] border-[var(--color-border-default)] py-[var(--space-500)]"
            >
              <summary className="type-heading-h3 flex cursor-pointer list-none items-center justify-between gap-[var(--space-400)] [&::-webkit-details-marker]:hidden">
                {question}
                <img
                  src={plusSecondary}
                  alt=""
                  width={20}
                  height={20}
                  className="group-open:rotate-45 motion-safe:transition-[rotate]"
                />
              </summary>
              <p className={`type-body-large pt-[var(--space-300)] ${muted}`}>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* --landing-spread goes from 0 to 1 as the ribbon scrolls in, fanning the cards out. */}
      <div aria-hidden inert className="landing-fan flex w-full items-center justify-center pt-[var(--space-1600)]">
        {ribbon.map((card, index) => (
          <div
            key={index}
            // --i runs from -3 to 3: the center card sits highest, flattest and on top.
            style={{ '--i': index - 3, zIndex: 3 - Math.abs(index - 3) } as CSSProperties}
            className="landing-float -mx-[var(--space-300)] w-[300px] shrink-0 translate-y-[calc(var(--i)*var(--i)*var(--landing-spread)*12px)] rotate-[calc(var(--i)*var(--landing-spread)*5deg)]"
          >
            {card}
          </div>
        ))}
      </div>

      <footer
        className={`type-caption-regular flex w-[928px] justify-between border-t-[length:var(--border-width-100)] border-[var(--color-border-default)] py-[var(--space-600)] ${muted}`}
      >
        <p>Trajexo · Fleet management for B2B teams</p>
        <p>© 2026</p>
      </footer>
    </div>
  )
}
