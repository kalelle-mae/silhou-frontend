import type { FormEvent } from 'react'

export interface FormState {
  name: string
  email: string
  username: string
  password: string
  notes: string
}

export const emptyForm = (): FormState => ({ name: '', email: '', username: '', password: '', notes: '' })

interface Props {
  mode: 'create' | 'edit'
  form: FormState
  saving: boolean
  error: string | null
  onChange: (form: FormState) => void
  onSubmit: (e: FormEvent) => void
  onCancel: () => void
}

export function LockerForm({ mode, form, saving, error, onChange, onSubmit, onCancel }: Props) {
  const set = (patch: Partial<FormState>) => onChange({ ...form, ...patch })

  return (
    <form className="panel entry-form" onSubmit={onSubmit}>
      <h2>{mode === 'create' ? 'New entry' : `Edit "${form.name}"`}</h2>

      <label>
        Name <span className="field-required">*</span>
        <input
          required
          maxLength={80}
          value={form.name}
          onChange={(e) => set({ name: e.target.value })}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          maxLength={254}
          value={form.email}
          onChange={(e) => set({ email: e.target.value })}
        />
      </label>

      <label>
        Username
        <input
          maxLength={80}
          value={form.username}
          onChange={(e) => set({ username: e.target.value })}
        />
      </label>

      <label>
        Password <span className="field-required">*</span>
        <input
          required
          maxLength={256}
          value={form.password}
          onChange={(e) => set({ password: e.target.value })}
        />
      </label>

      <label>
        Notes
        <textarea
          rows={3}
          maxLength={1000}
          value={form.notes}
          onChange={(e) => set({ notes: e.target.value })}
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <div className="panel-actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : mode === 'create' ? 'Create' : 'Save changes'}
        </button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
