import { STICKERS, type StickerKind } from './lockerMeta'

export function StickerArt({ kind }: { kind: StickerKind }) {
  const { color, rows } = STICKERS[kind]
  return (
    <svg viewBox="-1 -1 9 9" width="28" height="28" shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} /> : null
        )
      )}
    </svg>
  )
}
