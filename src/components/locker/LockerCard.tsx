import { useState } from 'react'
import type { PasswordEntry } from '../../services/passwords'

interface Props {
  entry: PasswordEntry
  onEdit: () => void
  onDelete: () => void
  error: string | null
}

export function LockerCard({ entry, onEdit, onDelete, error }: Props) {
  const [showPassword, setShowPassword] = useState(false)
  const [deleteArmed, setDeleteArmed] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  function copy(value: string, key: string) {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(null), 1500)
    })
  }

  return (
    <>
      <h2>{entry.name}</h2>

      {entry.email && (
        <div className="field-row">
          <span className="field-label">Email</span>
          <span className="field-value">{entry.email}</span>
          <button className="icon-btn" onClick={() => copy(entry.email!, 'email')}>
            {copied === 'email' ? 'ok' : 'copy'}
          </button>
        </div>
      )}

      {entry.username && (
        <div className="field-row">
          <span className="field-label">Username</span>
          <span className="field-value">{entry.username}</span>
          <button className="icon-btn" onClick={() => copy(entry.username!, 'username')}>
            {copied === 'username' ? 'ok' : 'copy'}
          </button>
        </div>
      )}

      <div className="field-row">
        <span className="field-label">Password</span>
        <span className="field-value mono">
          {showPassword ? entry.password : '••••••••'}
        </span>
        <button className="icon-btn" onClick={() => setShowPassword(v => !v)}>
          {showPassword ? 'hide' : 'show'}
        </button>
        <button className="icon-btn" onClick={() => copy(entry.password, 'password')}>
          {copied === 'password' ? 'ok' : 'copy'}
        </button>
      </div>

      {entry.notes && (
        <div className="field-row">
          <span className="field-label">Notes</span>
          <span className="field-value">{entry.notes}</span>
        </div>
      )}

      <div className="panel-actions">
        <button onClick={onEdit}>Edit</button>
        <button
          className={deleteArmed ? 'delete-armed' : 'delete-btn'}
          onClick={() => { if (!deleteArmed) { setDeleteArmed(true); return } onDelete() }}
        >
          {deleteArmed ? 'Confirm' : 'Delete'}
        </button>
        {deleteArmed && (
          <button onClick={() => setDeleteArmed(false)}>Cancel</button>
        )}
      </div>

      {error && <p className="form-error">{error}</p>}
    </>
  )
}
