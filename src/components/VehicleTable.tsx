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

// Figma cell width + the 16px gap before it. The last column takes the rest.
const columns = [
  ['Vehicle', 'w-[224px]'],
  ['License plate', 'w-[146px]'],
  ['Driver', 'w-[176px]'],
  ['Site', 'w-[146px]'],
  ['Mileage', 'w-[126px]'],
  ['Next service', 'w-[156px]'],
  ['Status', ''],
]

// The row border sits on the cells: border-collapse would shave half a pixel off the header.
const cell =
  'border-b-[length:var(--border-width-100)] border-[var(--color-border-default)] py-[var(--space-300)] pl-[var(--space-400)]'

export function VehicleTable({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <div className="overflow-x-auto">
      {/* 1097px = fixed columns + the widest badge; below that the table scrolls. */}
      <table className="w-full min-w-[1097px] table-fixed border-separate border-spacing-0 text-left">
        <colgroup>
          {columns.map(([label, width]) => (
            <col key={label} className={width} />
          ))}
        </colgroup>
        <thead className="bg-[var(--color-bg-muted)]">
          <tr>
            {columns.map(([label]) => (
              <th
                key={label}
                scope="col"
                className={`type-caption-regular text-[color:var(--color-fg-secondary)] ${cell}`}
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
              <td className={cell}>{v.mileage}</td>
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
