import type { CSSProperties } from 'react'
import type { PasswordEntry } from '../../services/passwords'

const PALETTE = ['#ff9e47', '#ff4fa8', '#7d45ff', '#4fcfff', '#c6ff47']

interface Props {
  entry: PasswordEntry
  index: number
  selected: boolean
  onClick: () => void
}

export function LockerDoor({ entry, index, selected, onClick }: Props) {
  const color = PALETTE[index % PALETTE.length]

  return (
    <button
      className="locker"
      style={{ '--c': color } as CSSProperties}
      aria-pressed={selected}
      onClick={onClick}
    >
      <span className="door">
        {(['tl', 'tr', 'bl', 'br'] as const).map((p) => (
          <span key={p} className={`vent ${p}`} />
        ))}
      </span>
      <span className="tag">{entry.name}</span>
    </button>
  )
}
