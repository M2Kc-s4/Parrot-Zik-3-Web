type SpatialOrbitProps = {
    value: number
    onChange?: (value: number) => void
}

const SIZE = 220
const CENTER = SIZE / 2
const R = 90

export function SpatialOrbit({ value, onChange }: SpatialOrbitProps) {
    const rad = (value * Math.PI) / 180
    const cx = CENTER + R * Math.sin(rad)
    const cy = CENTER - R * Math.cos(rad)

    const update = (svg: SVGSVGElement, clientX: number, clientY: number) => {
        const rect = svg.getBoundingClientRect()
        const px = ((clientX - rect.left) / rect.width) * SIZE
        const py = ((clientY - rect.top) / rect.height) * SIZE
        const deg = (Math.atan2(px - CENTER, -(py - CENTER)) * 180) / Math.PI
        onChange?.((deg + 360) % 360)
    }

    const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
        if (!onChange) return
        e.currentTarget.setPointerCapture(e.pointerId)
        update(e.currentTarget, e.clientX, e.clientY)
    }

    const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
        if (!onChange || e.buttons !== 1) return
        update(e.currentTarget, e.clientX, e.clientY)
    }

    return (
        <div className="orbit-wrap">
            <svg
                className="orbit"
                viewBox={`0 0 ${SIZE} ${SIZE}`}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                style={{ touchAction: 'none', cursor: onChange ? 'grab' : 'default' }}
            >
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

                <circle className="node node-active" cx={cx} cy={cy} r="6" />

                <text x={CENTER} y="14">0°</text>
                <text x="210" y="114">90°</text>
                <text x={CENTER} y="214">180°</text>
                <text x="12"  y="114">270°</text>
            </svg>
        </div>
    )
}