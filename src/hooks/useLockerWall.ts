import { useEffect, useState, type FormEvent } from 'react'
import { passwordsAPI, type PasswordEntry } from '../services/passwords'
import { setMeta, deleteMeta, type LockerMeta } from '../components/locker/lockerMeta'
import { emptyForm, type FormState } from '../components/locker/LockerForm'

function parseEntries(result: unknown): PasswordEntry[] {
  if (Array.isArray(result)) return result
  const r = result as Record<string, unknown>
  if (Array.isArray(r?.entries)) return r.entries as PasswordEntry[]
  if (Array.isArray(r?.data)) return r.data as PasswordEntry[]
  return []
}

function entryToForm(e: PasswordEntry): FormState {
  return {
    name: e.name,
    email: e.email ?? '',
    username: e.username ?? '',
    password: e.password,
    notes: e.notes ?? '',
  }
}

export function useLockerWall() {
  const [entries, setEntries] = useState<PasswordEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)

  const [editingEntry, setEditingEntry] = useState<PasswordEntry | null>(null)
  const [editingIndex, setEditingIndex] = useState(0)

  const [formMode, setFormMode] = useState<null | 'create' | 'edit'>(null)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [formError, setFormError] = useState<string | null>(null)
  const [formSaving, setFormSaving] = useState(false)

  async function fetchEntries() {
    setLoading(true)
    setFetchError(null)
    try {
      const result = await passwordsAPI.getAllEntries()
      setEntries(parseEntries(result))
    } catch {
      setFetchError('Could not load entries. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchEntries() }, [])

  function openCreate() {
    setEditingEntry(null)
    setEditingIndex(entries.length)
    setFormMode('create')
    setForm(emptyForm())
    setFormError(null)
  }

  function openEdit(entry: PasswordEntry, index: number) {
    setEditingEntry(entry)
    setEditingIndex(index)
    setFormMode('edit')
    setForm(entryToForm(entry))
    setFormError(null)
  }

  function closeForm() {
    setFormMode(null)
    setFormError(null)
    setEditingEntry(null)
  }

  async function handleSubmit(e: FormEvent, meta: LockerMeta) {
    e.preventDefault()
    setFormSaving(true)
    setFormError(null)
    try {
      const payload = {
        name: form.name,
        email: form.email || undefined,
        username: form.username || undefined,
        password: form.password,
        notes: form.notes || undefined,
      }

      if (formMode === 'create') {
        const result = await passwordsAPI.createEntry(payload)
        const newId: number | undefined = result?.entry?.id ?? result?.data?.id ?? result?.id
        if (newId) setMeta(newId, meta)
        await fetchEntries()
      } else if (formMode === 'edit' && editingEntry) {
        await passwordsAPI.updateEntry(editingEntry.id, payload)
        setMeta(editingEntry.id, meta)
        await fetchEntries()
      }

      setFormMode(null)
      setEditingEntry(null)
    } catch {
      setFormError('Something went wrong. Please try again.')
    } finally {
      setFormSaving(false)
    }
  }

  async function handleDelete(id: number) {
    try {
      await passwordsAPI.deleteEntry(id)
      deleteMeta(id)
      await fetchEntries()
    } catch {
      console.error('Delete failed')
    }
  }

  return {
    entries,
    loading,
    fetchError,
    editingEntry,
    editingIndex,
    formMode,
    form,
    setForm,
    formError,
    formSaving,
    openCreate,
    openEdit,
    closeForm,
    handleSubmit,
    handleDelete,
  }
}
