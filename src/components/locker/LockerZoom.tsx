import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'

interface Props {
  origin: DOMRect
  color: string
  name: string
  pattern: 'plain' | 'stripes' | 'dots'
  stickers?: ReactNode
  children: ReactNode
  onClose: () => void
}

let audio: AudioContext | undefined

function creak() {
  audio ??= new AudioContext()
  void audio.resume()
  const t = audio.currentTime
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = 'square'
  ;[90, 130, 110, 170, 150, 220].forEach((hz, i) => osc.frequency.setValueAtTime(hz, t + i * 0.05))
  gain.gain.setValueAtTime(0.04, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t + 0.35)
}

function Door({ color, pattern }: { color: string; pattern: string }) {
  return (
    <>
      <div className={`lz-face ${pattern}`} style={{ backgroundColor: color }} />
      <svg viewBox="0 0 218 360" preserveAspectRatio="none" shapeRendering="crispEdges" width="100%" height="100%">
        <rect x="20" y="20" width="178" height="320" fill="none" stroke="#493b78" strokeWidth="10" />
        {[56, 266].map((y) => (
          <g key={y} fill="#493b78">
            <rect x="187" y={y} width="22" height="30" />
            <rect x="193" y={y + 5} width="10" height="6" fill={color} />
            <rect x="193" y={y + 18} width="10" height="7" fill={color} />
          </g>
        ))}
        {[51, 129].flatMap((x) =>
          [64, 81, 98, 257, 275, 292].map((y) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="32" height="6" fill="#fff" opacity="0.45" />
              <rect x={x + 4} y={y} width="6" height="6" fill="#fff" opacity="0.6" />
              <rect x={x} y={y + 6} width="32" height="6" fill="#493b78" />
            </g>
          ))
        )}
      </svg>
    </>
  )
}

// phase: 0=in wall, 1=zoomed, 2=door open, 3=card showing
export default function LockerZoom({ origin, color, name, pattern, stickers, children, onClose }: Props) {
  const [phase, setPhase] = useState(0)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    const steps: [number, number][] = closing
      ? [[2, 0], [1, 200], [0, 650]]
      : [[1, 30], [2, 900], [3, 1500]]
    const timers = steps.map(([p, ms]) => window.setTimeout(() => setPhase(p), ms))
    if (closing) timers.push(window.setTimeout(onClose, 1100))
    return () => timers.forEach(clearTimeout)
  }, [closing]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (phase === 2) creak()
  }, [phase])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setClosing(true)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const scale = Math.min(
    (window.innerHeight * 0.9) / origin.height,
    (window.innerWidth * 0.42) / origin.width
  )
  const dx = window.innerWidth / 2 - (origin.left + origin.width / 2)
  const dy = window.innerHeight / 2 - (origin.top + origin.height / 2)

  const stage: CSSProperties = {
    left: origin.left,
    top: origin.top,
    width: origin.width,
    height: origin.height,
    background: color,
    perspective: origin.width * 6,
    transform: phase ? `translate(${dx}px, ${dy}px) scale(${scale})` : 'none',
  }

  return (
    <div className={`lz p${phase}`} role="dialog" aria-modal="true">
      <style>{css}</style>
      <div className="lz-shade" onClick={() => setClosing(true)} />
      <div className="lz-stage" style={stage}>
        <div className="lz-inside" />
        <div className="lz-door">
          <div className="lz-front">
            <Door color={color} pattern={pattern} />
            {name && <span className="lz-tag">{name}</span>}
            {stickers}
          </div>
          <div className="lz-back" style={{ backgroundColor: color }} />
        </div>
      </div>
      {phase === 3 && (
        <div className="lz-card">
          <button type="button" autoFocus onClick={() => setClosing(true)}>✕ Close</button>
          {children}
        </div>
      )}
    </div>
  )
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Pixelify+Sans&display=swap");
.lz{position:fixed;inset:0;z-index:100;font:17px "Pixelify Sans",monospace}
.lz-shade{position:absolute;inset:0;background:#1d1736;opacity:0;transition:opacity .4s}
.lz:not(.p0) .lz-shade{opacity:.85}
.lz-stage{position:fixed;transition:transform .5s steps(8)}
.lz-inside{position:absolute;left:6.9%;right:6.9%;top:4.2%;bottom:4.2%;background:linear-gradient(#493b78 0 32%,#8d7bc4 32% 34%,#2c2250 34%)}
.lz-door{position:absolute;inset:0;transform-origin:93% center;transform-style:preserve-3d;transition:transform .6s steps(7)}
.lz-front,.lz-back{position:absolute;backface-visibility:hidden}
.lz-front{inset:0}
.lz-back{left:6.9%;right:6.9%;top:4.2%;bottom:4.2%;transform:rotateY(180deg);border:6px solid #493b78;box-shadow:inset 0 0 0 999px #0004}
.lz-face{position:absolute;left:6.9%;right:6.9%;top:4.2%;bottom:4.2%}
.lz-face.stripes{background-image:repeating-linear-gradient(90deg,#fff4 0 8px,transparent 8px 16px)}
.lz-face.dots{background-image:radial-gradient(#fff8 3px,transparent 4px);background-size:18px 18px}
.lz-door>svg,.lz-face+svg{position:absolute;inset:0}
.lz-tag{position:absolute;left:5%;right:8%;top:44%;text-align:center;background:#fff;color:#2c2250;border:3px solid #493b78;padding:3px;font:14px "Pixelify Sans",monospace}
.p2 .lz-door,.p3 .lz-door{transform:rotateY(130deg)}
.lz-card{position:fixed;left:50%;top:50%;width:min(380px,90vw);max-height:80vh;overflow:auto;padding:20px;display:grid;gap:10px;background:#efeaff;color:#2c2250;border:6px solid #493b78;box-shadow:8px 8px 0 #0006;font:17px "Pixelify Sans",monospace;transform:translate(-50%,-50%);animation:lz-pop .35s steps(6)}
.lz-card h2{margin:0;font-size:22px;text-align:center}
.lz-card>button{justify-self:end;font:inherit;color:inherit;background:#fff;border:4px solid #493b78;padding:4px 10px;cursor:pointer}
.lz-card .field-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.lz-card .field-label{font-size:13px;color:#6b5c99;min-width:72px}
.lz-card .field-value{flex:1;word-break:break-all;font-size:14px}
.lz-card .field-value.mono{font-family:monospace;letter-spacing:.05em}
.lz-card .icon-btn{padding:4px 8px;font-size:13px;border:3px solid #493b78;background:#efeaff;cursor:pointer;font:inherit;color:inherit}
.lz-card .panel-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}
.lz-card .panel-actions button{font:inherit;color:inherit;background:#fff;border:4px solid #493b78;padding:6px 12px;cursor:pointer}
.lz-card .delete-btn{color:#cc2200}
.lz-card .delete-armed{background:#cc2200;color:#fff;border-color:#cc2200}
.lz-card .form-error{color:#cc2200;margin:0;font-size:13px}
@keyframes lz-pop{from{transform:translate(-50%,-50%) scale(.2)}to{transform:translate(-50%,-50%) scale(1)}}
@media (prefers-reduced-motion:reduce){.lz *{transition:none!important;animation:none!important}}
`
