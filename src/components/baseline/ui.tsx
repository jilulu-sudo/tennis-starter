import type { ReactNode } from 'react'

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 4,
        background: 'var(--surface-well)',
        border: '1px solid var(--line-hair)',
        borderRadius: 'var(--radius-md)',
        padding: 4,
        height: 44,
      }}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="ff-cjk-ui"
            style={{
              flex: 1,
              border: 'none',
              cursor: 'pointer',
              borderRadius: 'var(--radius-sm)',
              fontSize: 13,
              fontWeight: active ? 500 : 400,
              color: active ? 'var(--text-title)' : 'var(--text-muted)',
              background: active ? 'var(--surface-raised)' : 'transparent',
              boxShadow: active ? 'var(--shadow-xs)' : 'none',
              transition: 'var(--t-tint, color .18s)',
            }}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

export function Button({
  variant = 'primary',
  children,
  onClick,
}: {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
  onClick?: () => void
}) {
  const styles: Record<string, React.CSSProperties> = {
    primary: { background: 'var(--ink-900)', color: 'var(--text-on-accent)', border: '1px solid var(--ink-900)' },
    secondary: { background: 'var(--surface-raised)', color: 'var(--text-title)', border: '1px solid var(--line-strong)' },
    ghost: { background: 'transparent', color: 'var(--text-muted)', border: '1px solid transparent' },
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className="ff-cjk-ui"
      style={{
        width: '100%',
        height: 44,
        borderRadius: 'var(--radius-pill)',
        fontSize: 14,
        letterSpacing: 'var(--track-ui)',
        cursor: 'pointer',
        ...styles[variant],
      }}
    >
      {children}
    </button>
  )
}

export function ProgressLine({ value, from, to, meta }: { value: number; from: string; to: string; meta: string }) {
  const stations = Array.from({ length: 20 }, (_, i) => i / 19)
  return (
    <div>
      <div style={{ position: 'relative', height: 8 }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 3,
            height: 2,
            background: 'var(--progress-track)',
            borderRadius: 2,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 3,
            height: 2,
            width: `${value * 100}%`,
            background: 'var(--progress-here)',
            borderRadius: 2,
          }}
        />
        {stations.map((s) => (
          <span
            key={s}
            style={{
              position: 'absolute',
              left: `${s * 100}%`,
              top: 0,
              width: 6,
              height: 6,
              borderRadius: '50%',
              transform: 'translateX(-3px)',
              background: s <= value ? 'var(--progress-here)' : 'var(--line-strong)',
            }}
          />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <span className="ff-cjk-ui" style={{ fontSize: 12, color: 'var(--text-faint)' }}>{from}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{meta}</span>
        <span className="ff-cjk-ui" style={{ fontSize: 12, color: 'var(--text-faint)' }}>{to}</span>
      </div>
    </div>
  )
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        background: '#2A2620',
        borderRadius: 46,
        padding: 11,
        boxShadow: '0 32px 70px -34px rgba(33,28,21,.55)',
      }}
    >
      <div
        style={{
          background: 'var(--surface-page)',
          borderRadius: 36,
          height: 800,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        <StatusBar />
        {children}
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div style={{ height: 46, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px 0 32px', flex: 'none' }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-body)', fontVariantNumeric: 'tabular-nums' }}>9:41</span>
      <span style={{ width: 22, height: 11, border: '1.4px solid var(--text-muted)', borderRadius: 3, position: 'relative' }}>
        <span style={{ position: 'absolute', inset: '1.5px', right: 5, background: 'var(--text-muted)', borderRadius: 1 }} />
      </span>
    </div>
  )
}

export function ScreenLabel({ index, subtitle, mark }: { index: string; subtitle: string; mark?: boolean }) {
  return (
    <div>
      <div className="ff-cjk-ui" style={{ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: mark ? 'var(--mark)' : 'var(--text-faint)' }}>
        {index}
      </div>
      <div className="ff-cjk-text" style={{ fontSize: 15, color: 'var(--text-muted)', marginTop: 4 }}>{subtitle}</div>
    </div>
  )
}
