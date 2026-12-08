// Figma: "Table Row" (3:214), Type=Header / Type=Body
import { StatusBadge, type Status } from './StatusBadge'

export type Vehicle = {
  name: string
  plate: string
  driver: string
  site: string
  mileage: string
  nextService: string
  status: Status
  /** Set when the vehicle has a detail screen. */
  href?: string
}

// Each column's share of the table width, in the Figma proportions, so extra width spreads across
// every column instead of piling up after Status. At the 896px minimum each share still fits its
// longest value, and Status fits the widest badge ("Out of service").
const columns = [
  ['Vehicle', 'w-[18%]'],
  ['License plate', 'w-[14%]'],
  ['Driver', 'w-[15.5%]'],
  ['Site', 'w-[12%]'],
  ['Mileage', 'w-[12.5%]'],
  ['Next service', 'w-[13.5%]'],
  ['Status', 'w-[14.5%]'],
]

// The row border sits on the cells: border-collapse would shave half a pixel off the header.
// The panel around the table gives the 24px inset, so the outer cells add none, and the last row
// drops its divider so the panel's bottom padding closes the list.
const cell =
  'border-b-[length:var(--border-width-100)] border-[var(--color-border-default)] py-[var(--space-300)] pl-[var(--space-400)] first:pl-0 in-[tbody_tr:last-child]:border-b-0'
// Quantities are right-aligned so their digits line up; the padding keeps them off the next column.
const numeric = 'pr-[var(--space-400)] text-right'
const numericColumns = new Set(['Mileage'])

export function VehicleTable({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <div className="overflow-x-auto">
      {/* Below 896px the columns would crowd their content, so the table scrolls instead. */}
      <table className="w-full min-w-[896px] table-fixed border-separate border-spacing-0 text-left">
        <colgroup>
          {columns.map(([label, width]) => (
            <col key={label} className={width} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map(([label]) => (
              <th
                key={label}
                scope="col"
                className={`type-label-small caps-label text-[color:var(--color-fg-secondary)] ${cell} ${numericColumns.has(label) ? numeric : ''}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="type-body-regular text-[color:var(--color-fg-secondary)]">
          {vehicles.map((v) => (
            <tr key={v.plate}>
              <td className={`type-body-medium text-[color:var(--color-fg-primary)] ${cell}`}>
                {v.href ? <a href={v.href}>{v.name}</a> : v.name}
              </td>
              <td className={cell}>{v.plate}</td>
              <td className={cell}>{v.driver}</td>
              <td className={cell}>{v.site}</td>
              <td className={`${cell} ${numeric}`}>{v.mileage}</td>
              <td className={cell}>{v.nextService}</td>
              <td className={cell}>
                <div className="flex">
                  <StatusBadge status={v.status} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
