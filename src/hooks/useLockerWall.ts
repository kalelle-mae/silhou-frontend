import { useEffect, useState, type FormEvent } from 'react'
import { passwordsAPI, type PasswordEntry } from '../services/passwords'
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

  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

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
      setEntries(parseEntries(result))
    } catch {
      setFetchError('Could not load entries. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchEntries() }, [])

  function selectEntry(id: number) {
    setSelectedId(id)
    setFormMode(null)
    setDeleteError(null)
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
      const payload = {
        name: form.name,
        email: form.email || undefined,
        username: form.username || undefined,
        password: form.password,
        notes: form.notes || undefined,
      }

      if (formMode === 'create') {
        const result = await passwordsAPI.createEntry(payload)
        const refreshed = await passwordsAPI.getAllEntries()
        const list = parseEntries(refreshed)
        setEntries(list)
        const newId: number | undefined =
          result?.entry?.id ?? result?.data?.id ?? result?.id
        setSelectedId(newId ?? (list.length ? list[list.length - 1].id : null))
      } else if (formMode === 'edit' && selected) {
        await passwordsAPI.updateEntry(selected.id, payload)
        await fetchEntries()
        setSelectedId(selected.id)
      }

      setFormMode(null)
    } catch {
      setFormError('Something went wrong. Please try again.')
    } finally {
      setFormSaving(false)
    }
  }

  async function handleDelete() {
    if (!selected) return
    try {
      await passwordsAPI.deleteEntry(selected.id)
      setSelectedId(null)
      setDeleteError(null)
      await fetchEntries()
    } catch {
      setDeleteError('Delete failed. Please try again.')
    }
  }

  return {
    entries,
    loading,
    fetchError,
    selected,
    deleteError,
    formMode,
    form,
    setForm,
    formError,
    formSaving,
    selectEntry,
    openCreate,
    openEdit,
    closeForm,
    handleSubmit,
    handleDelete,
  }
}
