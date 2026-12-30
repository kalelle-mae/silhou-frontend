import { useState, type CSSProperties, type FormEvent, type MouseEvent } from 'react'
import {
  COLORS, PATTERNS, STICKERS, MAX_STICKERS,
  getMetaFromEntry,
  type Pattern, type StickerKind, type StickerPlacement, type LockerMeta,
} from './lockerMeta'
import { StickerArt } from './StickerArt'

export interface FormState {
  name: string
  email: string
  username: string
  password: string
  notes: string
}

export const emptyForm = (): FormState => ({ name: '', email: '', username: '', password: '', notes: '' })

import type { PasswordEntry } from '../../services/passwords'

interface Props {
  mode: 'create' | 'edit'
  entry: PasswordEntry | null
  entryIndex: number
  form: FormState
  saving: boolean
  error: string | null
  onChange: (form: FormState) => void
  onSubmit: (e: FormEvent, meta: LockerMeta) => void
  onCancel: () => void
}

export function LockerForm({ mode, entry, entryIndex, form, saving, error, onChange, onSubmit, onCancel }: Props) {
  const set = (patch: Partial<FormState>) => onChange({ ...form, ...patch })
  const [tab, setTab] = useState<'details' | 'style'>('details')

  const initial = entry !== null
    ? getMetaFromEntry({ id: entry.id, metadata: entry.metadata }, entryIndex)
    : {
        color: Object.values(COLORS)[entryIndex % Object.values(COLORS).length],
        pattern: 'plain' as Pattern,
        stickers: [] as StickerPlacement[],
      }

  const [color, setColor] = useState(initial.color)
  const [pattern, setPattern] = useState<Pattern>(initial.pattern)
  const [stickers, setStickers] = useState<StickerPlacement[]>(initial.stickers)
  const [stickerKind, setStickerKind] = useState<StickerKind>('heart')

  function placeSticker(e: MouseEvent<HTMLButtonElement>) {
    if (stickers.length >= MAX_STICKERS) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.detail ? ((e.clientX - box.left) / box.width) * 100 : 50
    const y = e.detail ? ((e.clientY - box.top) / box.height) * 100 : 50
    setStickers([...stickers, { kind: stickerKind, x, y }])
  }

  function handleSubmit(e: FormEvent) {
    onSubmit(e, { color, pattern, stickers })
  }

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <h2>{mode === 'create' ? 'New locker' : `Edit "${form.name}"`}</h2>

      {/* Tabs */}
      <div className="form-tabs">
        <button type="button" className={tab === 'details' ? 'tab tab--active' : 'tab'} onClick={() => setTab('details')}>
          Details
        </button>
        <button type="button" className={tab === 'style' ? 'tab tab--active' : 'tab'} onClick={() => setTab('style')}>
          Style
        </button>
      </div>

      {/* Tab: Details */}
      {tab === 'details' && (
        <div className="tab-panel">
          <label>
            Name <span className="field-required">*</span>
            <input required maxLength={80} value={form.name} onChange={(e) => set({ name: e.target.value })} />
          </label>
          <label>
            Email
            <input type="email" maxLength={254} value={form.email} onChange={(e) => set({ email: e.target.value })} />
          </label>
          <label>
            Username
            <input maxLength={80} value={form.username} onChange={(e) => set({ username: e.target.value })} />
          </label>
          <label>
            Password <span className="field-required">*</span>
            <input required maxLength={256} value={form.password} onChange={(e) => set({ password: e.target.value })} />
          </label>
          <label>
            Notes
            <textarea rows={2} maxLength={1000} value={form.notes} onChange={(e) => set({ notes: e.target.value })} />
          </label>
        </div>
      )}

      {/* Tab: Style */}
      {tab === 'style' && (
        <div className="tab-panel">
          <label>Color</label>
          <div className="color-row">
            {Object.entries(COLORS).map(([name, hex]) => (
              <button
                type="button"
                key={hex}
                aria-label={name}
                aria-pressed={color === hex}
                className="color-swatch"
                style={{ background: hex }}
                onClick={() => setColor(hex)}
              />
            ))}
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} title="Custom color" id="custom-color" className="color-picker-input" />
            <label htmlFor="custom-color" className="color-custom-btn">Custom</label>
          </div>

          <label>
            Door pattern
            <select value={pattern} onChange={(e) => setPattern(e.target.value as Pattern)}>
              {PATTERNS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>

          <label>Stickers</label>
          <div className="sticker-row">
            {(Object.keys(STICKERS) as StickerKind[]).map((k) => (
              <button type="button" key={k} aria-label={k} aria-pressed={k === stickerKind} onClick={() => setStickerKind(k)}>
                <StickerArt kind={k} />
              </button>
            ))}
          </div>
          <span className="form-hint">Click the preview to place a sticker ({stickers.length}/{MAX_STICKERS})</span>

          <button
            type="button"
            className={`locker locker-preview ${pattern}`}
            style={{ '--c': color } as CSSProperties}
            onClick={placeSticker}
            aria-label="Place sticker on preview"
          >
            <span className="door">
              {(['tl', 'tr', 'bl', 'br'] as const).map((p) => (
                <span key={p} className={`vent ${p}`} />
              ))}
            </span>
            <span className="tag">{form.name || 'Preview'}</span>
            {stickers.map((s, i) => (
              <span key={i} className="sticker" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                <StickerArt kind={s.kind} />
              </span>
            ))}
          </button>

          <div className="sticker-row">
            <button type="button" disabled={!stickers.length} onClick={() => setStickers(stickers.slice(0, -1))}>Undo</button>
            <button type="button" disabled={!stickers.length} onClick={() => setStickers([])}>Clear all</button>
          </div>
        </div>
      )}

      {error && <p className="form-error">{error}</p>}

      <hr className="form-divider" />
      <div className="panel-actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : mode === 'create' ? 'Create' : 'Save changes'}
        </button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
