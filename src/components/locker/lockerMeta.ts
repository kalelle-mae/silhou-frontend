// Visual metadata stored in localStorage, keyed by password entry id.
// This keeps the API clean — the backend only handles credentials.

export const COLORS = {
  Orange: '#ff9e47',
  Pink: '#ff4fa8',
  Purple: '#7d45ff',
  Blue: '#4fcfff',
  Lime: '#c6ff47',
} as const

export const PALETTE = Object.values(COLORS)

export const PATTERNS = ['plain', 'stripes', 'dots'] as const
export type Pattern = (typeof PATTERNS)[number]

export const STICKERS = {
  heart: { color: '#ff2e63', rows: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...', '.......'] },
  star:  { color: '#ffcf3f', rows: ['...#...', '..###..', '#######', '.#####.', '..###..', '.##.##.', '##...##'] },
  bolt:  { color: '#fff36b', rows: ['...###.', '..###..', '.###...', '######.', '..###..', '.##....', '##.....'] },
  smile: { color: '#ffffff', rows: ['.#####.', '#######', '#.###.#', '#######', '#.###.#', '##...##', '.#####.'] },
  music: { color: '#1fd1a5', rows: ['..#####', '..#...#', '..#...#', '..#...#', '###.###', '###.###', '.......'] },
} as const
export type StickerKind = keyof typeof STICKERS

export const MAX_STICKERS = 12

export interface StickerPlacement {
  kind: StickerKind
  x: number // percent
  y: number // percent
}

export interface LockerMeta {
  color: string
  pattern: Pattern
  stickers: StickerPlacement[]
}

const STORAGE_KEY = 'silhou_locker_meta'

function loadAll(): Record<number, LockerMeta> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

function saveAll(data: Record<number, LockerMeta>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch { /* ignore */ }
}

export function getMeta(id: number, index: number): LockerMeta {
  const all = loadAll()
  return all[id] ?? {
    color: PALETTE[index % PALETTE.length],
    pattern: 'plain',
    stickers: [],
  }
}

export function getMetaFromEntry(
  entry: { id: number; metadata: LockerMeta | null },
  index: number
): LockerMeta {
  // prefer server metadata, fall back to localStorage (migration period), then defaults
  if (entry.metadata) return entry.metadata
  const all = loadAll()
  return all[entry.id] ?? {
    color: PALETTE[index % PALETTE.length],
    pattern: 'plain',
    stickers: [],
  }
}

export function setMeta(id: number, meta: LockerMeta) {
  const all = loadAll()
  all[id] = meta
  saveAll(all)
}

export function deleteMeta(id: number) {
  const all = loadAll()
  delete all[id]
  saveAll(all)
}
