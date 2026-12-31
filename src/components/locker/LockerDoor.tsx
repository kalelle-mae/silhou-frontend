import { type CSSProperties } from 'react'
import type { PasswordEntry } from '../../services/passwords'
import { getMetaFromEntry } from './lockerMeta'
import { StickerArt } from './StickerArt'

interface Props {
  entry: PasswordEntry
  index: number
  onClick: (rect: DOMRect) => void
}

export function LockerDoor({ entry, index, onClick }: Props) {
  const meta = getMetaFromEntry(entry, index)
  const { color, pattern, stickers } = meta

  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    onClick(rect)
  }

  return (
    <div
      className={`locker ${pattern}`}
      style={{ '--c': color } as CSSProperties}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.click()}
      aria-label={`Open ${entry.name}`}
    >
      <div className="door-art">
        <span className="door">
          {(['tl', 'tr', 'bl', 'br'] as const).map((p) => (
            <span key={p} className={`vent ${p}`} />
          ))}
        </span>
        <span className="tag">{entry.name}</span>
        {stickers.map((s, i) => (
          <span key={i} className="sticker" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <StickerArt kind={s.kind} />
          </span>
        ))}
      </div>
    </div>
  )
}
