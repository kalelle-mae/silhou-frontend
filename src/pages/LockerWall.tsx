import { useRef, useState } from 'react'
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
  const wallRef = useRef<HTMLDivElement>(null)
  const [search, setSearch] = useState('')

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

  function scrollWall(dir: 'left' | 'right') {
    if (!wallRef.current) return
    const amount = wallRef.current.clientWidth - 16
    wallRef.current.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' })
  }

  const filtered = entries.filter(e =>
    !search || e.name.toLowerCase().includes(search.toLowerCase()) ||
    (e.email ?? '').toLowerCase().includes(search.toLowerCase()) ||
    (e.username ?? '').toLowerCase().includes(search.toLowerCase())
  )
  const showScrollBtns = filtered.length > 4

  return (
    <div className="lockers">
      <style>{lockerCss}</style>

      <header>
        <img src="/logo.png" alt="Silhou" className="header-logo" />
        <button className="logout-btn" onClick={handleLogout}>Log out</button>
      </header>

      {loading && <p className="status">Loading lockers…</p>}
      {fetchError && <p className="status error">{fetchError}</p>}

      {!loading && !fetchError && (
        <div className="wall-wrapper">
          {showScrollBtns && (
            <button className="scroll-btn scroll-btn--left" onClick={() => scrollWall('left')} aria-label="Scroll left">◀</button>
          )}
          <div className={`wall${filtered.length <= 4 ? ' wall--single-row' : ''}`} ref={wallRef}>
            {filtered.length === 0 && (
              <p className="empty-hint">{search ? 'No lockers match your search.' : 'No entries yet.'}</p>
            )}
            {filtered.map((entry, i) => (
              <LockerDoor
                key={entry.id}
                entry={entry}
                index={i}
                onEdit={() => openEdit(entry, i)}
                onDelete={() => handleDelete(entry.id)}
              />
            ))}
            {/* Fill remaining slots so last page has consistent border */}
            {Array.from({ length: (4 - (filtered.length % 4)) % 4 }).map((_, i) => (
              <div key={`placeholder-${i}`} className="locker-placeholder" />
            ))}
          </div>
          {showScrollBtns && (
            <button className="scroll-btn scroll-btn--right" onClick={() => scrollWall('right')} aria-label="Scroll right">▶</button>
          )}
        </div>
      )}

      {/* Floating bottom bar */}
      <div className="float-bar">
        <input
          className="float-search"
          type="text"
          placeholder="Search lockers…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search lockers"
        />
        <button className="float-add" onClick={openCreate}>+ New</button>
      </div>

      {formMode !== null && (
        <LockerModal onClose={closeForm}>
          <LockerForm
            mode={formMode}
            entry={editingEntry}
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
