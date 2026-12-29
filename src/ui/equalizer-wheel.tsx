import { useRef, useState } from 'react'

const SECTORS = [
    { key: 'deep',    label: 'Deep',    angle: 0   },
    { key: 'punchy',  label: 'Punchy',  angle: 60  },
    { key: 'club',    label: 'Club',    angle: 120 },
    { key: 'vocal',   label: 'Vocal',   angle: 180 },
    { key: 'cristal', label: 'Cristal', angle: 240 },
    { key: 'pop',     label: 'Pop',     angle: 300 },
] as const

type SectorKey = typeof SECTORS[number]['key']

function nearestSector(angle: number): SectorKey {
    const a = ((angle % 360) + 360) % 360
    let best: typeof SECTORS[number] = SECTORS[0]
    let bestDiff = Infinity
    for (const s of SECTORS) {
        const diff = Math.min(Math.abs(a - s.angle), 360 - Math.abs(a - s.angle))
        if (diff < bestDiff) { bestDiff = diff; best = s }
    }
    return best.key
}

export type ThumbValue = {
    r: number
    theta: number
}

type EqualizerWheelProps = {
    value: ThumbValue
    onChange: (value: ThumbValue) => void
}

const SIZE = 280
const CENTER = SIZE / 2
const MAX_R = 128

export function EqualizerWheel({ value, onChange }: EqualizerWheelProps) {
    const svgRef = useRef<SVGSVGElement>(null)
    const [dragging, setDragging] = useState(false)

    const rad = (value.theta * Math.PI) / 180
    const rr = (Math.min(100, Math.max(0, value.r)) / 100) * MAX_R
    const cx = CENTER + rr * Math.sin(rad)
    const cy = CENTER - rr * Math.cos(rad)

    const active = nearestSector(value.theta)

    const updateFromPointer = (clientX: number, clientY: number) => {
        const svg = svgRef.current
        if (!svg) return
        const rect = svg.getBoundingClientRect()
        const px = ((clientX - rect.left) / rect.width) * SIZE
        const py = ((clientY - rect.top) / rect.height) * SIZE

        const dx = px - CENTER
        const dy = -(py - CENTER)
        const len = Math.hypot(dx, dy)
        const r = Math.round(Math.min(1, len / MAX_R) * 100)
        const theta = Math.round(((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360)

        onChange({ r, theta })
    }

    const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        setDragging(true)
        updateFromPointer(e.clientX, e.clientY)
    }

    const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
        if (!dragging) return
        updateFromPointer(e.clientX, e.clientY)
    }

    const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
        e.currentTarget.releasePointerCapture(e.pointerId)
        setDragging(false)
    }

    return (
        <div className="wheel-wrap">
            <div className="wheel">
                <svg
                    ref={svgRef}
                    viewBox={`0 0 ${SIZE} ${SIZE}`}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    style={{ touchAction: 'none', cursor: dragging ? 'grabbing' : 'grab' }}
                >
                    <defs>
                        <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="rgba(217,160,102,0)" />
                            <stop offset="70%" stopColor="rgba(217,160,102,.12)" />
                            <stop offset="100%" stopColor="rgba(217,160,102,.35)" />
                        </radialGradient>
                        <radialGradient id="dotGrad" cx="40%" cy="35%" r="70%">
                            <stop offset="0%" stopColor="#fff" />
                            <stop offset="45%" stopColor="#f0c08a" />
                            <stop offset="100%" stopColor="#c98c4e" />
                        </radialGradient>
                    </defs>

                    <circle className="sector-glow" cx={CENTER} cy={CENTER} r="120" />

                    <circle className="ring-outer" cx={CENTER} cy={CENTER} r="128" />
                    <circle className="ring-mid"   cx={CENTER} cy={CENTER} r="108" />
                    <circle className="ring-inner" cx={CENTER} cy={CENTER} r="86" />

                    <line className="spoke" x1={CENTER} y1="12"  x2={CENTER} y2="268" />
                    <line className="spoke" x1="12"  y1={CENTER} x2="268" y2={CENTER} />
                    <line className="spoke" x1="49"  y1="49"  x2="231" y2="231" />
                    <line className="spoke" x1="231" y1="49"  x2="49"  y2="231" />

                    {SECTORS.map(s => {
                        const rad = (s.angle * Math.PI) / 180
                        const lx = CENTER + 108 * Math.sin(rad)
                        const ly = CENTER - 108 * Math.cos(rad)
                        const cls = s.key === active ? 'label label-active' : 'label'
                        return (
                            <text key={s.key} className={cls} x={lx} y={ly}>
                                {s.label}
                            </text>
                        )
                    })}

                    <circle className="dot-halo" cx={cx} cy={cy} r="16" />
                    <circle className="dot" cx={cx} cy={cy} r="9" />
                    <circle className="dot-core" cx={cx - 3} cy={cy - 3} r="3" />
                </svg>
            </div>
        </div>
    )
}

const PRESETS = [
    [8, 4, 0, -1, -2],  // Deep, 0°
    [5, 6, 0, 1, 0],    // Punchy, 60°
    [6, 2, -2, 2, 4],   // Club, 120°
    [-3, 0, 5, 4, 0],   // Vocal, 180°
    [-3, -2, 0, 4, 7],  // Cristal, 240°
    [2, 1, 3, 2, 3],    // Pop, 300°
] as const

const BOOST = 2.5

export function thumbToGains(r: number, theta: number): number[] {
    const rr = Math.min(100, Math.max(0, r))
    const strength = Math.sqrt(rr / 100) * BOOST
    const pos = (((theta % 360) + 360) % 360) / 60
    const i = Math.floor(pos)
    const mix = pos - i
    const from = PRESETS[i]!
    const to = PRESETS[(i + 1) % PRESETS.length]!

    return from.map((g, band) => {
        const v = (g * (1 - mix) + to[band]! * mix) * strength
        return Math.round(Math.min(12, Math.max(-12, v)) * 10) / 10
    })
}