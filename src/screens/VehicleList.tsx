// Figma: "02 · Vehicle list" (7:335). Static data copied from the frame.
import download from '../assets/icons/download.svg'
import filter from '../assets/icons/filter.svg'
import location from '../assets/icons/location.svg'
import plusPrimary from '../assets/icons/plus-primary.svg'
import search from '../assets/icons/search.svg'
import { Button, ButtonGroup } from '../components/Button'
import { FilterChip } from '../components/FilterChip'
import { PageHeader } from '../components/PageHeader'
import { TextField } from '../components/TextField'
import { VehicleTable, type Vehicle } from '../components/VehicleTable'

const chips = [
  { label: 'All', count: '1,248', selected: true },
  { label: 'Active', count: '1,104' },
  { label: 'In maintenance', count: '96' },
  { label: 'Alerts', count: '31' },
  { label: 'Out of service', count: '17' },
]

const vehicles: Vehicle[] = [
  { name: 'Renault Master L2H2', plate: 'GE-482-KT', driver: 'Camille Bertin', site: 'Lyon Gerland', mileage: '84,310 km', nextService: 'Jan 12, 2027', status: 'active', href: '#/vehicles/GE-482-KT' },
  { name: 'Renault Master L3H2', plate: 'GE-517-ZA', driver: 'Lucas Perrin', site: 'Genève', mileage: '102,554 km', nextService: 'Dec 3, 2026', status: 'maintenance' },
  { name: 'Peugeot e-Expert', plate: 'VD-118-RS', driver: 'Yanis Haddad', site: 'Lausanne', mileage: '41,902 km', nextService: 'Dec 4, 2026', status: 'alert' },
  { name: 'Citroën Berlingo', plate: 'GE-905-LP', driver: 'Sarah Vuilleumier', site: 'Genève', mileage: '63,145 km', nextService: 'Dec 9, 2026', status: 'maintenance' },
  { name: 'Iveco Daily 35S', plate: 'FR-233-MN', driver: 'Marc Rochat', site: 'Fribourg', mileage: '118,760 km', nextService: 'Dec 15, 2026', status: 'active' },
  { name: 'Renault Kangoo E-Tech', plate: 'VD-640-HC', driver: 'Inès Favre', site: 'Lausanne', mileage: '22,310 km', nextService: 'Feb 11, 2027', status: 'active' },
  { name: 'Ford Transit Custom', plate: 'NE-302-GT', driver: 'Thomas Girard', site: 'Neuchâtel', mileage: '95,027 km', nextService: 'Jan 28, 2027', status: 'active' },
  { name: 'Toyota Proace City', plate: 'VS-071-AB', driver: 'Unassigned', site: 'Sion', mileage: '12,480 km', nextService: 'Mar 20, 2027', status: 'outOfService' },
]

// ponytail: filters, chips and pagination do nothing yet; the 8 rows are the whole
// data set. Wire them when there is a real source for the 1,248 vehicles.
export function VehicleList() {
  return (
    <>
      <PageHeader title="Vehicles" subtitle="1,248 vehicles across 6 sites">
        <ButtonGroup>
          <Button variant="secondary" icon={download}>
            Export to CSV
          </Button>
          <Button icon={plusPrimary}>Add a vehicle</Button>
        </ButtonGroup>
      </PageHeader>

      <div role="search" className="card flex items-end gap-[var(--space-400)] p-[var(--space-500)]">
        {/* The frame draws Search in its Focus state, so it takes focus on load. */}
        <TextField label="Search" icon={search} defaultValue="Master" autoFocus />
        <TextField label="Site" icon={location} defaultValue="All sites" />
        <TextField label="Status" icon={filter} defaultValue="All statuses" />
        <Button variant="ghost">Reset</Button>
      </div>

      <div className="flex gap-[var(--space-200)]">
        {chips.map((chip) => (
          <FilterChip key={chip.label} {...chip} />
        ))}
      </div>

      <div className="card overflow-hidden">
        <VehicleTable vehicles={vehicles} />
        <div className="flex items-center gap-[var(--space-200)] px-[var(--space-400)] py-[var(--space-300)]">
          <p className="type-caption-regular flex-1 text-[color:var(--color-fg-secondary)]">
            Showing 1 to 8 of 1,248 vehicles
          </p>
          <Button variant="secondary">Previous</Button>
          <Button variant="secondary">Next</Button>
        </div>
      </div>
    </>
  )
}
