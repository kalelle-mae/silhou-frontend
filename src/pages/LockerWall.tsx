import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LockerDoor } from '../components/locker/LockerDoor'
import { LockerForm } from '../components/locker/LockerForm'
import { LockerModal } from '../components/locker/LockerModal'
import { lockerCss } from '../components/locker/lockerCss'
import { useLockerWall } from '../hooks/useLockerWall'

export default function LockerWall() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const {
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
  } = useLockerWall()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <div className="lockers">
      <style>{lockerCss}</style>

      <header>
        <h1>Silhou</h1>
        <button onClick={openCreate}>+ New locker</button>
        <button className="logout-btn" onClick={handleLogout}>Log out</button>
      </header>

      {loading && <p className="status">Loading lockers…</p>}
      {fetchError && <p className="status error">{fetchError}</p>}

      {!loading && !fetchError && (
        <div className={`wall${entries.length <= 4 ? ' wall--single-row' : ''}`}>
          {entries.length === 0 && (
            <p className="empty-hint">No entries yet. Add one with "+ New locker".</p>
          )}
          {entries.map((entry, i) => (
            <LockerDoor
              key={entry.id}
              entry={entry}
              index={i}
              onEdit={() => openEdit(entry, i)}
              onDelete={() => handleDelete(entry.id)}
            />
          ))}
        </div>
      )}

      {formMode !== null && (
        <LockerModal onClose={closeForm}>
          <LockerForm
            mode={formMode}
            entryId={editingEntry?.id ?? null}
            entryIndex={editingIndex}
            form={form}
            saving={formSaving}
            error={formError}
            onChange={setForm}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </LockerModal>
      )}
    </div>
  )
}
