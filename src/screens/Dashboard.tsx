// Figma: "01 · Dashboard" (6:2). Static data copied from the frame.
import kpiFuel from '../assets/icons/kpi-fuel.svg'
import kpiMaintenance from '../assets/icons/kpi-maintenance.svg'
import plusPrimary from '../assets/icons/plus-primary.svg'
import plusSecondary from '../assets/icons/plus-secondary.svg'
import vehicle from '../assets/icons/vehicle.svg'
import { Button, ButtonGroup } from '../components/Button'
import { KpiCard, type KpiCardProps } from '../components/KpiCard'
import { ListItem, type ListItemProps } from '../components/ListItem'
import { PageHeader } from '../components/PageHeader'
import { VehicleTable, type Vehicle } from '../components/VehicleTable'

const kpis: KpiCardProps[] = [
  { label: 'Active vehicles', value: '1,248', icon: vehicle, trend: 'up', delta: '+4.2%' },
  { label: 'Utilization rate', value: '82%', icon: vehicle, trend: 'up', delta: '+3.1%' },
  { label: 'Fuel cost (month)', value: 'CHF 184,320', icon: kpiFuel, trend: 'down', delta: '-1.8%' },
  { label: 'Overdue maintenance', value: '17', icon: kpiMaintenance, trend: 'down', delta: '-12%' },
]

// Bar heights as drawn in Figma (the frame holds no raw values).
const bars = [
  ['Dec', 'h-[115px]'], ['Jan', 'h-[124px]'], ['Feb', 'h-[110px]'],
  ['Mar', 'h-[139px]'], ['Apr', 'h-[148px]'], ['May', 'h-[162px]'],
  ['Jun', 'h-[176px]'], ['Jul', 'h-[143px]'], ['Aug', 'h-[128px]'],
  ['Sep', 'h-[180px]'], ['Oct', 'h-[190px]'], ['Nov', 'h-[167px]'],
] as const

const upcoming: ListItemProps[] = [
  { title: 'Renault Master L2H2', subtitle: 'GE-482-KT · Oil change, Dec 2', status: 'maintenance' },
  { title: 'Peugeot e-Expert', subtitle: 'VD-118-RS · Winter tires, Dec 4', status: 'alert' },
  { title: 'Citroën Berlingo', subtitle: 'GE-905-LP · Technical inspection, Dec 9', status: 'active' },
  { title: 'Iveco Daily 35S', subtitle: 'FR-233-MN · 60,000 km service, Dec 15', status: 'active' },
]

const watched: Vehicle[] = [
  { name: 'Renault Master L2H2', plate: 'GE-482-KT', driver: 'Camille Bertin', site: 'Lyon Gerland', mileage: '84,310 km', nextService: 'Jan 12, 2027', status: 'active', href: '#/vehicles/GE-482-KT' },
  { name: 'Peugeot e-Expert', plate: 'VD-118-RS', driver: 'Yanis Haddad', site: 'Lausanne', mileage: '41,902 km', nextService: 'Dec 4, 2026', status: 'alert' },
  { name: 'Citroën Berlingo', plate: 'GE-905-LP', driver: 'Sarah Vuilleumier', site: 'Genève', mileage: '63,145 km', nextService: 'Dec 9, 2026', status: 'maintenance' },
  { name: 'Iveco Daily 35S', plate: 'FR-233-MN', driver: 'Marc Rochat', site: 'Fribourg', mileage: '118,760 km', nextService: 'Dec 15, 2026', status: 'active' },
  { name: 'Toyota Proace City', plate: 'VS-071-AB', driver: 'Unassigned', site: 'Sion', mileage: '12,480 km', nextService: 'Mar 20, 2027', status: 'outOfService' },
]

const muted = 'type-caption-regular text-[color:var(--color-fg-secondary)]'
const chartColumns = 'grid grid-cols-12 items-end gap-[clamp(2px,2.3cqi,var(--space-300))]'
const chartColumn = 'flex min-w-0 flex-col items-center gap-[var(--space-200)]'

function ChartSkeleton() {
  return (
    <li aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
      <div className={`${chartColumns} h-full`}>
        {bars.map(([month, height]) => (
          <div key={month} className={`mileage-chart-placeholder ${chartColumn}`}>
            <span className={`mileage-chart-sheen w-full rounded-t-[var(--radius-200)] ${height}`} />
            <span className="flex h-4 w-full items-center justify-center">
              <span className="mileage-chart-sheen h-[var(--space-150)] w-[22px] max-w-full rounded-[var(--radius-100)]" />
            </span>
          </div>
        ))}
      </div>
    </li>
  )
}

export function Dashboard() {
  return (
    <>
      <PageHeader title="Dashboard" subtitle="Hello Léa, here is your fleet status on November 26, 2026.">
        {/* Labels, variants and plus icons are exactly what the Figma frame shows. */}
        <ButtonGroup>
          <Button variant="secondary" icon={plusSecondary}>
            Save
          </Button>
          <Button icon={plusPrimary}>Cancel</Button>
        </ButtonGroup>
      </PageHeader>

      <div className="flex gap-[var(--space-400)]">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="flex flex-col items-stretch gap-[var(--space-400)] xl:flex-row">
        <section className="card @container flex min-w-0 flex-1 flex-col gap-[var(--space-400)] p-[var(--space-600)]">
          <div className="flex items-start gap-[var(--space-400)]">
            <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-100)]">
              <h2 className="type-heading-h3">Kilometers driven</h2>
              <p className={muted}>Last 12 months, entire fleet (thousands of km)</p>
            </div>
            <div className="flex items-center gap-[var(--space-150)]">
              <span className="size-2 rounded-[2px] bg-[var(--color-bg-accent)]" />
              <span className={muted}>2026</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <ul aria-label="Kilometers driven per month" className={`${chartColumns} relative h-[240px] min-w-[360px]`}>
              {bars.map(([month, height]) => (
                <li key={month} className={`mileage-chart-value ${chartColumn}`}>
                  <span className={`w-full rounded-t-[var(--radius-100)] bg-[var(--color-bg-accent)] ${height}`} />
                  <span className={muted}>{month}</span>
                </li>
              ))}
              <ChartSkeleton />
            </ul>
          </div>
        </section>

        <section className="card flex shrink-0 flex-col gap-[var(--space-400)] p-[var(--space-500)] xl:w-[380px]">
          <h2 className="type-heading-h3">Upcoming maintenance</h2>
          <ul className="flex flex-col gap-[var(--space-400)]">
            {upcoming.map((item) => (
              <ListItem key={item.title} {...item} />
            ))}
          </ul>
        </section>
      </div>

      <section className="card overflow-hidden">
        <div className="flex items-center px-[var(--space-600)] py-[var(--space-500)]">
          <h2 className="type-heading-h3 flex-1">Vehicles to watch</h2>
          <Button variant="ghost" href="#/vehicles">
            View all vehicles
          </Button>
        </div>
        <VehicleTable vehicles={watched} />
      </section>
    </>
  )
}
