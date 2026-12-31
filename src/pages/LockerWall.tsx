import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LockerDoor } from '../components/locker/LockerDoor'
import { LockerCard } from '../components/locker/LockerCard'
import { LockerForm } from '../components/locker/LockerForm'
import { LockerModal } from '../components/locker/LockerModal'
import LockerZoom from '../components/locker/LockerZoom'
import '../components/locker/locker.css'
import { getMetaFromEntry } from '../components/locker/lockerMeta'
import { StickerArt } from '../components/locker/StickerArt'
import { useLockerWall } from '../hooks/useLockerWall'
import type { PasswordEntry } from '../services/passwords'

export default function LockerWall() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const wallRef = useRef<HTMLDivElement>(null)
  const [search, setSearch] = useState('')

  // zoom state
  const [zoomedEntry, setZoomedEntry] = useState<PasswordEntry | null>(null)
  const [zoomedRect, setZoomedRect] = useState<DOMRect | null>(null)
  const [zoomedIndex, setZoomedIndex] = useState(0)
  const [deleteError, setDeleteError] = useState<string | null>(null)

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

  function openZoom(entry: PasswordEntry, index: number, rect: DOMRect) {
    setZoomedEntry(entry)
    setZoomedIndex(index)
    setZoomedRect(rect)
    setDeleteError(null)
  }

  function closeZoom() {
    setZoomedEntry(null)
    setZoomedRect(null)
  }

  async function handleZoomDelete() {
    if (!zoomedEntry) return
    try {
      await handleDelete(zoomedEntry.id)
      closeZoom()
    } catch {
      setDeleteError('Delete failed. Please try again.')
    }
  }

  const filtered = entries.filter(e =>
    !search || e.name.toLowerCase().includes(search.toLowerCase()) ||
    (e.email ?? '').toLowerCase().includes(search.toLowerCase()) ||
    (e.username ?? '').toLowerCase().includes(search.toLowerCase())
  )
  const showScrollBtns = filtered.length > 4

  return (
    <div className="lockers">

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
                onClick={(rect) => openZoom(entry, i, rect)}
              />
            ))}
            {Array.from({ length: (4 - (filtered.length % 4)) % 4 }).map((_, i) => (
              <div key={`placeholder-${i}`} className="locker-placeholder" />
            ))}
          </div>
          {showScrollBtns && (
            <button className="scroll-btn scroll-btn--right" onClick={() => scrollWall('right')} aria-label="Scroll right">▶</button>
          )}
        </div>
      )}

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

      {/* Locker zoom animation */}
      {zoomedEntry && zoomedRect && (
        <LockerZoom
          origin={zoomedRect}
          color={getMetaFromEntry(zoomedEntry, zoomedIndex).color}
          name={zoomedEntry.name}
          pattern={getMetaFromEntry(zoomedEntry, zoomedIndex).pattern}
          stickers={getMetaFromEntry(zoomedEntry, zoomedIndex).stickers.map((s, i) => (
            <span key={i} className="sticker" style={{ left: `${s.x}%`, top: `${s.y}%`, position: 'absolute', transform: 'translate(-50%,-50%)', width: '12%', height: '12%', pointerEvents: 'none' }}>
              <StickerArt kind={s.kind} />
            </span>
          ))}
          onClose={closeZoom}
        >
          <LockerCard
            entry={zoomedEntry}
            onEdit={() => { closeZoom(); openEdit(zoomedEntry, zoomedIndex) }}
            onDelete={handleZoomDelete}
            error={deleteError}
          />
        </LockerZoom>
      )}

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
