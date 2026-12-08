// Figma: "Schedule maintenance" (118:1025) in file m0W9iWjyr2teWb2Vzp5WYA, shown as a
// modal over the vehicle detail screens. Static data copied from the frame.
import calendar from '../assets/icons/calendar.svg'
import clock from '../assets/icons/clock.svg'
import close from '../assets/icons/close.svg'
import location from '../assets/icons/location.svg'
import vehicle from '../assets/icons/vehicle.svg'
import map from '../assets/map-gerland.svg'
import { Button } from '../components/Button'
import { Picker } from '../components/Picker'
import { StatusBadge } from '../components/StatusBadge'

// The options drawn in the two Figma pickers.
const dates = ['Mon, Dec 14', 'Tue, Dec 15', 'Wed, Dec 16', 'Thu, Dec 17', 'Fri, Dec 18']
const times = ['8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM']

const caption = 'type-caption-regular text-[color:var(--color-fg-secondary)]'
const section = 'flex flex-col gap-[var(--space-200)]'

// ponytail: nothing receives the booking. "Book appointment" only checks that a date
// and a time are chosen (native validation), then closes.
export function ScheduleMaintenance() {
  return (
    <dialog
      id="schedule-maintenance"
      aria-labelledby="schedule-maintenance-title"
      // Every opening starts empty.
      onClose={(event) => event.currentTarget.querySelector('form')?.reset()}
      // The shadow has no Figma variable, and the backdrop is not designed.
      className="m-auto w-[640px] rounded-[var(--radius-400)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)] text-[color:var(--color-fg-primary)] shadow-[0_10px_32px_0_rgba(19,27,46,0.13)] backdrop:bg-[rgba(19,27,46,0.4)]"
    >
      <form method="dialog">
        <header className="flex h-[100px] items-start gap-[var(--space-400)] p-[var(--space-600)]">
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-100)]">
            <h2 id="schedule-maintenance-title" className="type-heading-h2">
              Schedule maintenance
            </h2>
            <p className="type-body-regular text-[color:var(--color-fg-secondary)]">
              Choose a date and time for this vehicle’s service.
            </p>
          </div>
          <button
            type="submit"
            formNoValidate
            aria-label="Close"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-200)] bg-[var(--color-bg-subtle)]"
          >
            <img src={close} alt="" />
          </button>
        </header>

        <div className="flex flex-col gap-[var(--space-600)] px-[var(--space-600)] pb-[var(--space-600)]">
          <div className="flex items-center gap-[var(--space-300)] rounded-[var(--radius-300)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] px-[var(--space-400)] py-[var(--space-300)]">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-200)] bg-[var(--color-bg-accent-subtle)]">
              <img src={vehicle} alt="" width={20} height={20} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-50)]">
              <p className="type-body-semibold">Renault Master L2H2</p>
              <p className={caption}>GE-482-KT · 12 m³ utility van</p>
            </div>
            <div className="flex items-center gap-[var(--space-200)]">
              <p className={caption}>Status</p>
              <StatusBadge status="active" />
            </div>
          </div>

          <section className={section}>
            <h3 className="type-heading-h3">Vehicle location</h3>
            <div className="card overflow-hidden">
              {/* Labels sit at the frame's coordinates over the exported map. */}
              <div role="img" aria-label="Schematic map of Gerland showing GE-482-KT" className="relative h-[186px] overflow-hidden">
                <img src={map} alt="" width={592} height={186} className="max-w-none" />
                <p className="type-label-small-strong absolute top-[53px] left-[387px] text-[color:var(--color-fg-secondary)]">
                  GERLAND
                </p>
                <p className={`${caption} absolute top-[91px] left-[42px]`}>Rhône</p>
                <p className="type-label-small-strong absolute top-[77px] left-[248px] flex gap-[var(--space-200)] rounded-[var(--radius-200)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)] px-[var(--space-300)] py-[var(--space-200)]">
                  <img src={vehicle} alt="" width={20} height={20} />
                  GE-482-KT
                </p>
                <p className={`${caption} absolute top-[150px] left-[480px] rounded-[var(--radius-100)] bg-[var(--color-bg-default)] px-[var(--space-200)] py-[var(--space-100)]`}>
                  Schematic map
                </p>
              </div>
              <div className="flex items-center gap-[var(--space-200)] px-[var(--space-400)] py-[var(--space-300)]">
                <img src={location} alt="" width={20} height={20} />
                <div className="flex flex-col gap-[var(--space-50)]">
                  <p className="type-body-semibold">Avenue Jean Jaurès, Lyon 7th</p>
                  <p className={caption}>Last reported location</p>
                </div>
              </div>
            </div>
          </section>

          <section className={section}>
            <h3 className="type-heading-h3">Appointment</h3>
            <div className="flex gap-[var(--space-400)]">
              <Picker label="Service date" name="date" icon={calendar} placeholder="Choose a date" options={dates} required />
              <Picker label="Service time" name="time" icon={clock} placeholder="Choose a time" options={times} required />
            </div>
          </section>
        </div>

        <div className="flex h-[100px] items-center justify-end gap-[var(--space-400)] border-t-[length:var(--border-width-100)] border-[var(--color-border-default)] px-[var(--space-600)]">
          <Button variant="secondary" type="submit" formNoValidate>
            Cancel
          </Button>
          <Button type="submit">Book appointment</Button>
        </div>
      </form>
    </dialog>
  )
}
