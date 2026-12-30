import { useEffect, useState, type CSSProperties, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { passwordsAPI, type PasswordEntry } from '../services/passwords'

const COLORS = { Orange: '#ff9e47', Pink: '#ff4fa8', Purple: '#7d45ff', Blue: '#4fcfff', Lime: '#c6ff47' } as const
const PALETTE: string[] = Object.values(COLORS)
const INK = '#493b78'

function LockerDoor({ entry, index, selected, onClick }: { entry: PasswordEntry; index: number; selected: boolean; onClick: () => void }) {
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

interface FormState {
  name: string
  email: string
  username: string
  password: string
  notes: string
}

const emptyForm = (): FormState => ({ name: '', email: '', username: '', password: '', notes: '' })

function entryToForm(e: PasswordEntry): FormState {
  return {
    name: e.name,
    email: e.email ?? '',
    username: e.username ?? '',
    password: e.password,
    notes: e.notes ?? '',
  }
}

export default function LockerWall() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const [entries, setEntries] = useState<PasswordEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)

  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [deleteArmed, setDeleteArmed] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  // form mode: null = detail view, 'create' = new entry, 'edit' = editing selected
  const [formMode, setFormMode] = useState<null | 'create' | 'edit'>(null)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [formError, setFormError] = useState<string | null>(null)
  const [formSaving, setFormSaving] = useState(false)

  const selected = entries.find((e) => e.id === selectedId) ?? null

  async function fetchEntries() {
    setLoading(true)
    setFetchError(null)
    try {
      const result = await passwordsAPI.getAllEntries()
      // API may return { success, entries } or { success, data } or a plain array
      const list: PasswordEntry[] = Array.isArray(result)
        ? result
        : Array.isArray(result?.entries)
          ? result.entries
          : Array.isArray(result?.data)
            ? result.data
            : []
      setEntries(list)
    } catch {
      setFetchError('Could not load entries. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchEntries() }, [])

  function copyToClipboard(value: string, label: string) {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(label)
      setTimeout(() => setCopied(null), 1500)
    })
  }

  function openCreate() {
    setFormMode('create')
    setForm(emptyForm())
    setFormError(null)
    setSelectedId(null)
  }

  function openEdit() {
    if (!selected) return
    setFormMode('edit')
    setForm(entryToForm(selected))
    setFormError(null)
  }

  function closeForm() {
    setFormMode(null)
    setFormError(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setFormSaving(true)
    setFormError(null)
    try {
      if (formMode === 'create') {
        const result = await passwordsAPI.createEntry({
          name: form.name,
          email: form.email || undefined,
          username: form.username || undefined,
          password: form.password,
          notes: form.notes || undefined,
        })
        const refreshed = await passwordsAPI.getAllEntries()
        const list: PasswordEntry[] = Array.isArray(refreshed)
          ? refreshed
          : Array.isArray(refreshed?.entries)
            ? refreshed.entries
            : Array.isArray(refreshed?.data)
              ? refreshed.data
              : []
        setEntries(list)
        // select newly created entry
        const newId: number | undefined = result?.entry?.id ?? result?.data?.id ?? result?.id
        if (newId) setSelectedId(newId)
        else if (list.length) setSelectedId(list[list.length - 1].id)
        setFormMode(null)
      } else if (formMode === 'edit' && selected) {
        await passwordsAPI.updateEntry(selected.id, {
          name: form.name,
          email: form.email || undefined,
          username: form.username || undefined,
          password: form.password,
          notes: form.notes || undefined,
        })
        await fetchEntries()
        setSelectedId(selected.id)
        setFormMode(null)
      }
    } catch {
      setFormError('Something went wrong. Please try again.')
    } finally {
      setFormSaving(false)
    }
  }

  async function handleDelete() {
    if (!selected) return
    if (!deleteArmed) {
      setDeleteArmed(true)
      return
    }
    try {
      await passwordsAPI.deleteEntry(selected.id)
      setSelectedId(null)
      setDeleteArmed(false)
      await fetchEntries()
    } catch {
      setFormError('Delete failed. Please try again.')
    }
  }

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  const displayCredential = selected
    ? (selected.email ?? selected.username ?? null)
    : null

  return (
    <div className="lockers">
      <style>{css}</style>

      <header>
        <h1>Silhou</h1>
        <button onClick={openCreate}>+ New locker</button>
        <button className="logout-btn" onClick={handleLogout}>Log out</button>
      </header>

      {loading && <p className="status">Loading lockers…</p>}
      {fetchError && <p className="status error">{fetchError}</p>}

      {!loading && !fetchError && (
        <div className="wall">
          {entries.length === 0 && (
            <p className="empty-hint">No entries yet. Add one with "+ New locker".</p>
          )}
          {entries.map((entry, i) => (
            <LockerDoor
              key={entry.id}
              entry={entry}
              index={i}
              selected={entry.id === selectedId}
              onClick={() => {
                setSelectedId(entry.id)
                setFormMode(null)
                setDeleteArmed(false)
                setShowPassword(false)
              }}
            />
          ))}
        </div>
      )}

      {/* Detail panel */}
      {selected && formMode === null && (
        <div className="panel">
          <h2>{selected.name}</h2>

          {displayCredential && (
            <div className="field-row">
              <span className="field-label">{selected.email ? 'Email' : 'Username'}</span>
              <span className="field-value">{displayCredential}</span>
              <button
                className="icon-btn"
                onClick={() => copyToClipboard(displayCredential, 'credential')}
                aria-label="Copy"
              >
                {copied === 'credential' ? '✓' : '⎘'}
              </button>
            </div>
          )}

          <div className="field-row">
            <span className="field-label">Password</span>
            <span className="field-value mono">
              {showPassword ? selected.password : '••••••••'}
            </span>
            <button
              className="icon-btn"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? '🙈' : '👁'}
            </button>
            <button
              className="icon-btn"
              onClick={() => copyToClipboard(selected.password, 'password')}
              aria-label="Copy password"
            >
              {copied === 'password' ? '✓' : '⎘'}
            </button>
          </div>

          {selected.notes && (
            <div className="field-row notes-row">
              <span className="field-label">Notes</span>
              <span className="field-value notes">{selected.notes}</span>
            </div>
          )}

          <div className="panel-actions">
            <button onClick={openEdit}>Edit</button>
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
          {formError && <p className="form-error">{formError}</p>}
        </div>
      )}

      {/* Create / Edit form */}
      {formMode !== null && (
        <form className="panel entry-form" onSubmit={handleSubmit}>
          <h2>{formMode === 'create' ? 'New entry' : `Edit "${form.name}"`}</h2>

          <label>
            Name <span className="required">*</span>
            <input
              required
              maxLength={80}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label>
            Email
            <input
              type="email"
              maxLength={254}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>

          <label>
            Username
            <input
              maxLength={80}
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </label>

          <label>
            Password <span className="required">*</span>
            <input
              required
              maxLength={256}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>

          <label>
            Notes
            <textarea
              rows={3}
              maxLength={1000}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </label>

          {formError && <p className="form-error">{formError}</p>}

          <div className="panel-actions">
            <button type="submit" disabled={formSaving}>
              {formSaving ? 'Saving…' : formMode === 'create' ? 'Create' : 'Save changes'}
            </button>
            <button type="button" onClick={closeForm}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  )
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Pixelify+Sans&display=swap");

.lockers {
  --ink: ${INK};
  font: 17px "Pixelify Sans", monospace;
  color: #2c2250;
  background: #efeaff;
  padding: 16px;
  min-height: 100vh;
}
.lockers * { box-sizing: border-box; }

.lockers header {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 12px;
}
.lockers h1 { margin: 0 auto 0 0; font-size: 30px; }

.lockers button,
.lockers input,
.lockers select,
.lockers textarea {
  font: inherit;
  color: inherit;
  background: #fff;
  border: 4px solid var(--ink);
  padding: 6px 12px;
}
.lockers button { cursor: pointer; }
.lockers :focus-visible { outline: 4px solid #ffcf3f; }

.logout-btn { margin-left: auto; }

.wall {
  display: grid;
  grid-auto-flow: column;
  grid-template-rows: repeat(2, 240px);
  grid-auto-columns: 160px;
  gap: 8px;
  overflow-x: auto;
  overscroll-behavior: contain;
  background: var(--ink);
  padding: 8px;
}

.lockers .locker {
  position: relative;
  background: var(--c);
  border: 0;
  padding: 0;
}
.lockers .locker[aria-pressed="true"] {
  outline: 6px solid #ffcf3f;
  outline-offset: -6px;
}

.door {
  position: absolute;
  inset: 10px 14px;
  border: 7px solid var(--ink);
}
.door::before,
.door::after {
  content: "";
  position: absolute;
  right: -14px;
  width: 20px;
  height: 28px;
  border: 5px solid var(--ink);
  background: linear-gradient(var(--c) 6px, var(--ink) 6px 11px, var(--c) 11px);
}
.door::before { top: 24px; }
.door::after  { bottom: 24px; }

.vent {
  position: absolute;
  width: 26px;
  height: 36px;
  background: repeating-linear-gradient(#fff8 0 4px, var(--ink) 4px 9px, transparent 9px 13px);
}
.tl, .tr { top: 24px; }
.bl, .br { bottom: 24px; }
.tl, .bl { left: 18px; }
.tr, .br { right: 18px; }

.tag {
  position: absolute;
  left: 6px;
  right: 10px;
  top: 42%;
  background: #fff;
  border: 4px solid var(--ink);
  padding: 3px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.status { margin: 12px 0; }
.status.error { color: #cc2200; }
.empty-hint { color: #6b5c99; }

/* Detail / form panel */
.panel {
  margin-top: 20px;
  max-width: 520px;
  background: #fff;
  border: 4px solid var(--ink);
  padding: 16px;
  display: grid;
  gap: 12px;
}
.panel h2 { margin: 0; font-size: 22px; }

.field-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.field-label {
  font-size: 13px;
  color: #6b5c99;
  min-width: 72px;
}
.field-value {
  flex: 1;
  word-break: break-all;
}
.field-value.mono { font-family: monospace; letter-spacing: 0.05em; }
.notes-row { align-items: flex-start; }
.field-value.notes { white-space: pre-wrap; }

.icon-btn {
  padding: 4px 8px;
  font-size: 14px;
  border: 3px solid var(--ink);
  background: #efeaff;
  flex-shrink: 0;
}

.panel-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.delete-btn { color: #cc2200; }
.delete-armed { background: #cc2200; color: #fff; border-color: #cc2200; }

.form-error {
  color: #cc2200;
  margin: 0;
}
.required { color: #cc2200; }

.entry-form label {
  display: grid;
  gap: 4px;
}
.lockers button:disabled { opacity: 0.45; }
`
