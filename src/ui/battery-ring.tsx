type BatteryRingProps = {
    value: number
    charging?: boolean
    onChange?: (value: number) => void
}

export function BatteryRing({ value, charging }: BatteryRingProps) {
    return (
        <div className="ring-wrap">
            <svg className="ring" viewBox="0 0 260 260">
                <defs>
                    <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f0c08a" />
                        <stop offset="100%" stopColor="#c98c4e" />
                    </linearGradient>
                    <linearGradient id="numGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#cfc8d2" />
                    </linearGradient>
                </defs>
                <circle className="halo" cx="130" cy="130" r="118" />
                <circle className="halo halo-2" cx="130" cy="130" r="104" />
                <circle className="halo halo-3" cx="130" cy="130" r="90" />
                <circle className="track" cx="130" cy="130" r="78" />
                {charging && (
                    <circle
                        className="pulse"
                        cx="130" cy="130" r="78"
                        pathLength={100}
                        strokeDasharray={`${value} 100`}
                        transform="rotate(-90 130 130)"
                    />
                )}
                <circle
                    className="level"
                    cx="130" cy="130" r="78"
                    pathLength={100}
                    strokeDasharray={`${value} 100`}
                    transform="rotate(-90 130 130)"
                />
                <text className="percent" x="130" y="138">{value}%</text>
                <text className="caption" x="130" y="164">{charging ? 'заряжается' : 'заряд'}</text>
            </svg>
        </div>
    )
}