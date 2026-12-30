import { useState, type CSSProperties } from 'react'
import type { PasswordEntry } from '../../services/passwords'
import { getMetaFromEntry } from './lockerMeta'
import { StickerArt } from './StickerArt'

interface Props {
  entry: PasswordEntry
  index: number
  onEdit: () => void
  onDelete: () => void
}

export function LockerDoor({ entry, index, onEdit, onDelete }: Props) {
  const meta = getMetaFromEntry(entry, index)
  const { color, pattern, stickers } = meta

  const [showPassword, setShowPassword] = useState(false)
  const [deleteArmed, setDeleteArmed] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  function copy(value: string, key: string) {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(null), 1500)
    })
  }

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    if (!deleteArmed) { setDeleteArmed(true); return }
    onDelete()
  }

  return (
    <div className={`locker ${pattern}`} style={{ '--c': color } as CSSProperties}>
      {/* Door art */}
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

      {/* Hover overlay */}
      <div className="locker-overlay">
        <p className="overlay-name">{entry.name}</p>

        {entry.email && (
          <div className="overlay-row">
            <span className="overlay-label">Email</span>
            <span className="overlay-value">{entry.email}</span>
            <button className="icon-btn" onClick={(e) => { e.stopPropagation(); copy(entry.email!, 'email') }} aria-label="Copy email">
              {copied === 'email' ? 'ok' : 'copy'}
            </button>
          </div>
        )}

        {entry.username && (
          <div className="overlay-row">
            <span className="overlay-label">Username</span>
            <span className="overlay-value">{entry.username}</span>
            <button className="icon-btn" onClick={(e) => { e.stopPropagation(); copy(entry.username!, 'username') }} aria-label="Copy username">
              {copied === 'username' ? 'ok' : 'copy'}
            </button>
          </div>
        )}

        <div className="overlay-row">
          <span className="overlay-label">Password</span>
          <span className="overlay-value mono">
            {showPassword ? entry.password : '••••••••'}
          </span>
          <button className="icon-btn" onClick={(e) => { e.stopPropagation(); setShowPassword(v => !v) }} aria-label="Toggle password">
            {showPassword ? 'hide' : 'show'}
          </button>
          <button className="icon-btn" onClick={(e) => { e.stopPropagation(); copy(entry.password, 'password') }} aria-label="Copy password">
            {copied === 'password' ? 'ok' : 'copy'}
          </button>
        </div>

        {entry.notes && (
          <div className="overlay-row overlay-notes">
            <span className="overlay-label">Notes</span>
            <span className="overlay-value">{entry.notes}</span>
          </div>
        )}

        <div className="overlay-actions">
          <button onClick={(e) => { e.stopPropagation(); onEdit() }}>Edit</button>
          <button
            className={deleteArmed ? 'delete-armed' : 'delete-btn'}
            onClick={handleDelete}
          >
            {deleteArmed ? 'Confirm' : 'Delete'}
          </button>
          {deleteArmed && (
            <button onClick={(e) => { e.stopPropagation(); setDeleteArmed(false) }}>Cancel</button>
          )}
        </div>
      </div>
    </div>
  )
}
