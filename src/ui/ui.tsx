import type { ReactNode } from 'react'

export const App = ({ children }: { children: ReactNode }) => (
    <div className="app">{children}</div>
)

export const Title = ({ children }: { children: ReactNode }) => (
    <h1 className="title">{children}</h1>
)

export const Screen = ({ children }: { children: ReactNode }) => (
    <section className="screen">{children}</section>
)

export const Card = ({ children }: { children: ReactNode }) => (
    <section className="card">{children}</section>
)

export const SectionTitle = ({ children }: { children: ReactNode }) => (
    <div className="section-title">{children}</div>
)

type TabsProps<T extends string> = {
    value: T
    onChange: (v: T) => void
    items: { value: T; label: ReactNode }[]
}

export function Tabs<T extends string>({ value, onChange, items }: TabsProps<T>) {
    return (
        <nav className="tabs">
            {items.map(it => (
                <button
                    key={it.value}
                    type="button"
                    className="tab"
                    aria-selected={value === it.value}
                    onClick={() => onChange(it.value)}
                >
                    {it.label}
                </button>
            ))}
        </nav>
    )
}

export const Field = ({ children }: { children: ReactNode }) => (
    <div className="field">{children}</div>
)

export const FieldLabel = ({ children, hint }: { children: ReactNode; hint?: ReactNode }) => (
    <div>
        <div className="field-label">{children}</div>
        {hint && <div className="field-hint">{hint}</div>}
    </div>
)

export function Switch({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
    return (
        <input
            className="switch"
            type="checkbox"
            checked={checked}
            onChange={e => onChange(e.target.checked)}
        />
    )
}

type SelectProps = {
    value: string | number
    onChange: (v: string) => void
    children: ReactNode
}

export function Select({ value, onChange, children }: SelectProps) {
    return (
        <select className="select" value={value} onChange={e => onChange(e.target.value)}>
            {children}
        </select>
    )
}

type ChoiceTileProps = {
    active: boolean
    onPick: () => void
    children: ReactNode
}

export function ChoiceTile({ active, onPick, children }: ChoiceTileProps) {
    return (
        <button
            type="button"
            className="choice-tile"
            aria-pressed={active}
            onClick={onPick}
        >
            <span className="glyph" />
            {children}
        </button>
    )
}

export const ChoiceGrid = ({ children }: { children: ReactNode }) => (
    <div className="choice-grid">{children}</div>
)

export const InfoGrid = ({ children }: { children: ReactNode }) => (
    <div className="info-grid">{children}</div>
)

export function Info({ k, v }: { k: ReactNode; v: ReactNode }) {
    return (
        <div className="info">
            <div className="k">{k}</div>
            <div className="v">{v}</div>
        </div>
    )
}

export function Spinner({ label }: { label?: string }) {
    return (
        <div className="spinner-wrap">
            <div className="spinner">
                <div className="spinner-ring" />
                <div className="spinner-core" />
            </div>
            {label && <div className="spinner-label">{label}</div>}
        </div>
    )
}