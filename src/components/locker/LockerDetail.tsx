import { useState } from 'react'
import type { PasswordEntry } from '../../services/passwords'

interface Props {
  entry: PasswordEntry
  onEdit: () => void
  onDelete: () => void
  error: string | null
}

export function LockerDetail({ entry, onEdit, onDelete, error }: Props) {
  const [showPassword, setShowPassword] = useState(false)
  const [deleteArmed, setDeleteArmed] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const credential = entry.email ?? entry.username ?? null

  function copy(value: string, key: string) {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(null), 1500)
    })
  }

  function handleDelete() {
    if (!deleteArmed) {
      setDeleteArmed(true)
      return
    }
    onDelete()
  }

  return (
    <div className="panel">
      <h2>{entry.name}</h2>

      {credential && (
        <div className="field-row">
          <span className="field-label">{entry.email ? 'Email' : 'Username'}</span>
          <span className="field-value">{credential}</span>
          <button className="icon-btn" onClick={() => copy(credential, 'credential')} aria-label="Copy">
            {copied === 'credential' ? '✓' : '⎘'}
          </button>
        </div>
      )}

      <div className="field-row">
        <span className="field-label">Password</span>
        <span className="field-value mono">
          {showPassword ? entry.password : '••••••••'}
        </span>
        <button
          className="icon-btn"
          onClick={() => setShowPassword((v) => !v)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? '🙈' : '👁'}
        </button>
        <button className="icon-btn" onClick={() => copy(entry.password, 'password')} aria-label="Copy password">
          {copied === 'password' ? '✓' : '⎘'}
        </button>
      </div>

      {entry.notes && (
        <div className="field-row notes-row">
          <span className="field-label">Notes</span>
          <span className="field-value notes">{entry.notes}</span>
        </div>
      )}

      <div className="panel-actions">
        <button onClick={onEdit}>Edit</button>
        <button
          className={deleteArmed ? 'delete-armed' : 'delete-btn'}
          onClick={handleDelete}
        >
          {deleteArmed ? 'Confirm delete' : 'Delete'}
        </button>
        {deleteArmed && (
          <button onClick={() => setDeleteArmed(false)}>Cancel</button>
        )}
      </div>

      {error && <p className="form-error">{error}</p>}
    </div>
  )
}
