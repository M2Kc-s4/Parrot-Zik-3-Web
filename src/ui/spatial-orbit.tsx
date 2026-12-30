import { useState } from 'react'

const MIN_ANGLE = 30
const MAX_ANGLE = 180
const STEP = 30

type SpatialOrbitProps = {
    value: number
    onChange?: (value: number) => void
}

const SIZE = 220
const CENTER = SIZE / 2
const R = 90

function clampAngle(angle: number): number {
    const a = ((angle % 360) + 360) % 360
    if (a < MIN_ANGLE) return MIN_ANGLE
    if (a > MAX_ANGLE) return MAX_ANGLE
    return a
}

function snap(angle: number): number {
    return Math.round(clampAngle(angle) / STEP) * STEP
}

function polar(angle: number, radius = R) {
    const rad = (angle * Math.PI) / 180
    return {
        x: CENTER + radius * Math.sin(rad),
        y: CENTER - radius * Math.cos(rad),
    }
}

function describeArc(cx: number, cy: number, r: number, start: number, end: number): string {
    const s = (start * Math.PI) / 180
    const e = (end * Math.PI) / 180
    const x1 = cx + r * Math.sin(s)
    const y1 = cy - r * Math.cos(s)
    const x2 = cx + r * Math.sin(e)
    const y2 = cy - r * Math.cos(e)
    const largeArc = end - start > 180 ? 1 : 0
    return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`
}

export function SpatialOrbit({ value, onChange }: SpatialOrbitProps) {
    const [dragging, setDragging] = useState(false)
    const [preview, setPreview] = useState<number | null>(null)

    const shown = preview ?? clampAngle(value)
    const right = polar(shown)
    const left = polar(-shown)

    const update = (svg: SVGSVGElement, clientX: number, clientY: number) => {
        const rect = svg.getBoundingClientRect()
        const px = ((clientX - rect.left) / rect.width) * SIZE
        const py = ((clientY - rect.top) / rect.height) * SIZE
        const deg = (Math.atan2(px - CENTER, -(py - CENTER)) * 180) / Math.PI
        const a = ((deg % 360) + 360) % 360
        return a > 180 ? 360 - a : a
    }

    const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
        if (!onChange) return
        e.currentTarget.setPointerCapture(e.pointerId)
        setDragging(true)
        setPreview(clampAngle(update(e.currentTarget, e.clientX, e.clientY)))
    }

    const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
        if (!onChange || !dragging) return
        setPreview(clampAngle(update(e.currentTarget, e.clientX, e.clientY)))
    }

    const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
        e.currentTarget.releasePointerCapture(e.pointerId)
        setDragging(false)
        if (preview !== null) onChange?.(snap(preview))
        setPreview(null)
    }

    return (
        <div className="orbit-wrap">
            <svg
                className="orbit"
                viewBox={`0 0 ${SIZE} ${SIZE}`}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={{ touchAction: 'none', cursor: onChange ? (dragging ? 'grabbing' : 'grab') : 'default' }}
            >
                <defs>
                    <linearGradient id="orbitArcGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f0c08a" />
                        <stop offset="100%" stopColor="#c98c4e" />
                    </linearGradient>
                </defs>

                <circle className="center" cx={CENTER} cy={CENTER} r="46" />
                <circle className="center-dot" cx={CENTER} cy={CENTER} r="5" />
                <circle className="ring-bg" cx={CENTER} cy={CENTER} r={R} />
                <circle className="ring-dash" cx={CENTER} cy={CENTER} r={R} />
                <circle className="ring-bg" cx={CENTER} cy={CENTER} r="64" />

                <line className="tick" x1={CENTER} y1="20"  x2={CENTER} y2="28" />
                <line className="tick" x1={CENTER} y1="192" x2={CENTER} y2="200" />
                <line className="tick" x1="20"  y1={CENTER} x2="28"  y2={CENTER} />
                <line className="tick" x1="192" y1={CENTER} x2="200" y2={CENTER} />

                <circle className="node" cx={CENTER} cy="20"  r="5" />
                <circle className="node" cx="200" cy={CENTER} r="5" />
                <circle className="node" cx={CENTER} cy="200" r="5" />
                <circle className="node" cx="20"  cy={CENTER} r="5" />

                <path
                    className="orbit-arc"
                    d={describeArc(CENTER, CENTER, R, -shown, shown)}
                />

                <circle className="orbit-marker" cx={right.x} cy={right.y} r="7" />
                <circle className="orbit-marker-core" cx={right.x} cy={right.y} r="3" />
                <circle className="orbit-marker" cx={left.x}  cy={left.y}  r="7" />
                <circle className="orbit-marker-core" cx={left.x}  cy={left.y}  r="3" />

                <text x={CENTER} y="14">0°</text>
                <text x="210" y="114">90°</text>
                <text x={CENTER} y="214">180°</text>
                <text x="12"  y="114">90°</text>
            </svg>
        </div>
    )
}