// Figma: "01 · Dashboard" (6:2). Static data copied from the frame.
import kpiFuel from '../assets/icons/kpi-fuel.svg'
import kpiOverdue from '../assets/icons/kpi-overdue.svg'
import kpiUtilization from '../assets/icons/kpi-utilization.svg'
import download from '../assets/icons/download.svg'
import plusSecondary from '../assets/icons/plus-secondary.svg'
import vehicle from '../assets/icons/vehicle.svg'
import { Button, ButtonGroup } from '../components/Button'
import { KpiCard, type KpiCardProps } from '../components/KpiCard'
import { ListItem, type ListItemProps } from '../components/ListItem'
import { MileageChart, type MonthValue } from '../components/MileageChart'
import { PageHeader } from '../components/PageHeader'
import { VehicleTable, type Vehicle } from '../components/VehicleTable'

const kpis: KpiCardProps[] = [
  { label: 'Active vehicles', value: '1,248', icon: vehicle, trend: 'up', delta: '+4.2%' },
  { label: 'Utilization rate', value: '82%', icon: kpiUtilization, trend: 'up', delta: '+3.1%' },
  { label: 'Fuel cost (month)', value: 'CHF 184,320', icon: kpiFuel, trend: 'down', delta: '−1.8%' },
  { label: 'Overdue maintenance', value: '17', icon: kpiOverdue, trend: 'down', delta: '−12%' },
]

// Thousands of km per month. The Figma frame only has bar heights, so these are demo values scaled
// from them (13 per px), which keeps the drawn shape.
const mileage: MonthValue[] = [
  { month: 'Dec', label: 'Dec 2025', value: 1495 }, { month: 'Jan', label: 'Jan 2026', value: 1612 },
  { month: 'Feb', label: 'Feb 2026', value: 1430 }, { month: 'Mar', label: 'Mar 2026', value: 1807 },
  { month: 'Apr', label: 'Apr 2026', value: 1924 }, { month: 'May', label: 'May 2026', value: 2106 },
  { month: 'Jun', label: 'Jun 2026', value: 2288 }, { month: 'Jul', label: 'Jul 2026', value: 1859 },
  { month: 'Aug', label: 'Aug 2026', value: 1664 }, { month: 'Sep', label: 'Sep 2026', value: 2340 },
  { month: 'Oct', label: 'Oct 2026', value: 2470 }, { month: 'Nov', label: 'Nov 2026', value: 2171 },
]
// Called out sparingly: the low, the summer high and the peak. The tooltip carries the rest.
const mileageCallouts = [
  { index: 2, caption: 'Lowest month' },
  { index: 6, caption: 'Summer high' },
  { index: 10, caption: 'Highest month' },
]

const upcoming: ListItemProps[] = [
  { title: 'Renault Master L2H2', subtitle: 'GE-482-KT · Oil change, Dec 2', status: 'maintenance' },
  { title: 'Peugeot e-Expert', subtitle: 'VD-118-RS · Winter tires, Dec 4', status: 'alert' },
  { title: 'Citroën Berlingo', subtitle: 'GE-905-LP · Technical inspection, Dec 9', status: 'active' },
  { title: 'Iveco Daily 35S', subtitle: 'FR-233-MN · 60,000 km service, Dec 15', status: 'active' },
]

const watched: Vehicle[] = [
  { name: 'Renault Master L2H2', plate: 'GE-482-KT', driver: 'Camille Bertin', site: 'Lyon Gerland', mileage: '84,310 km', nextService: 'Jan 12, 2027', status: 'active', href: '#/vehicles/GE-482-KT' },
  { name: 'Peugeot e-Expert', plate: 'VD-118-RS', driver: 'Yanis Haddad', site: 'Lausanne', mileage: '41,902 km', nextService: 'Dec 4, 2026', status: 'alert' },
  { name: 'Citroën Berlingo', plate: 'GE-905-LP', driver: 'Sarah Vuilleumier', site: 'Genève', mileage: '63,145 km', nextService: 'Dec 9, 2026', status: 'maintenance' },
  { name: 'Iveco Daily 35S', plate: 'FR-233-MN', driver: 'Marc Rochat', site: 'Fribourg', mileage: '118,760 km', nextService: 'Dec 15, 2026', status: 'active' },
  { name: 'Toyota Proace City', plate: 'VS-071-AB', driver: 'Unassigned', site: 'Sion', mileage: '12,480 km', nextService: 'Mar 20, 2027', status: 'outOfService' },
]

const muted = 'type-caption-regular text-[color:var(--color-fg-secondary)]'

export function Dashboard() {
  return (
    <>
      <PageHeader title="Dashboard" subtitle="Hello Léa, here is your fleet status on November 26, 2026.">
        <ButtonGroup>
          <Button variant="secondary" icon={plusSecondary}>
            Add a vehicle
          </Button>
          <Button icon={download}>Export</Button>
        </ButtonGroup>
      </PageHeader>

      {/* A 12-column grid with one 16px gutter, across and down. */}
      <div className="flex flex-col gap-[var(--space-400)]">
      <div className="grid grid-cols-4 gap-[var(--space-400)]">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-400)] xl:grid-cols-2">
        <section className="card flex min-w-0 flex-col gap-[var(--space-400)] p-[var(--space-600)]">
          <div className="flex items-start gap-[var(--space-400)]">
            <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-100)]">
              <h2 className="type-heading-h3">Kilometers driven</h2>
              <p className={muted}>Last 12 months, entire fleet (thousands of km)</p>
            </div>
            <div className="flex items-center gap-[var(--space-150)]">
              <span className="size-2 rounded-[2px] neon-glow" />
              <span className={muted}>2026</span>
            </div>
          </div>
          <div className="flex flex-1 flex-col overflow-x-auto">
            <MileageChart data={mileage} callouts={mileageCallouts} unit="thousand km" />
          </div>
        </section>

        <section className="card flex min-w-0 flex-col gap-[var(--space-400)] p-[var(--space-600)]">
          <h2 className="type-heading-h3">Upcoming maintenance</h2>
          <ul className="flex flex-col gap-[var(--space-400)]">
            {upcoming.map((item) => (
              <ListItem key={item.title} {...item} showIcon={false} />
            ))}
          </ul>
        </section>
      </div>

      <section className="card overflow-hidden p-[var(--space-600)]">
        <div className="flex items-center pb-[var(--space-400)]">
          <h2 className="type-heading-h3 flex-1">Vehicles to watch</h2>
          <Button variant="ghost" href="#/vehicles">
            View all vehicles
          </Button>
        </div>
        <VehicleTable vehicles={watched} />
      </section>
      </div>
    </>
  )
}
