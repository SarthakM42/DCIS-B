'use client'
import { ReactNode } from 'react'

// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({ children, className = '', style = {} }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-xl border p-5 ${className}`}
      style={{ background: 'var(--card)', borderColor: 'var(--border)', ...style }}
    >
      {children}
    </div>
  )
}

export function Card2({ children, className = '', style = {} }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-xl border p-5 ${className}`}
      style={{ background: 'var(--card2)', borderColor: 'var(--border2)', ...style }}
    >
      {children}
    </div>
  )
}

// ── Button ────────────────────────────────────────────────────────────────────
type BtnVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export function Button({
  children, variant = 'primary', className = '', onClick, disabled, type = 'button', style = {},
}: {
  children: ReactNode; variant?: BtnVariant; className?: string;
  onClick?: () => void; disabled?: boolean; type?: 'button' | 'submit';
  style?: React.CSSProperties
}) {
  const base = 'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border-none cursor-pointer font-semibold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
  const variants: Record<BtnVariant, string> = {
    primary: 'text-white hover:-translate-y-0.5 hover:opacity-90',
    secondary: 'border',
    outline: 'border bg-transparent hover:border-purple-500',
    ghost: 'bg-transparent border-transparent hover:bg-white/5',
  }
  const variantStyle: Record<BtnVariant, React.CSSProperties> = {
    primary: { background: 'var(--brand-1)' },
    secondary: { background: 'rgba(108,63,232,.15)', borderColor: 'rgba(108,63,232,.4)', color: '#a78bfa' },
    outline: { borderColor: 'var(--border2)', color: 'var(--text2)' },
    ghost: { color: 'var(--text2)' },
  }
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      style={{ ...variantStyle[variant], ...style }}
    >
      {children}
    </button>
  )
}

// ── Input ─────────────────────────────────────────────────────────────────────
export function Input({ label, type = 'text', placeholder, value, onChange }: {
  label?: string; type?: string; placeholder?: string;
  value?: string; onChange?: (v: string) => void
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-xs mb-1.5" style={{ color: 'var(--text2)' }}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange?.(e.target.value)}
        className="w-full rounded-lg px-3.5 py-2.5 text-sm outline-none transition-all duration-200 focus:ring-1"
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--border)',
          color: 'var(--text)',
        }}
        onFocus={e => (e.target.style.borderColor = 'var(--purple)')}
        onBlur={e => (e.target.style.borderColor = 'var(--border)')}
      />
    </div>
  )
}

// ── Progress Row ──────────────────────────────────────────────────────────────
export function ProgressRow({ label, value, color = 'var(--brand-1)' }: {
  label: string; value: number; color?: string
}) {
  return (
    <div className="flex items-center gap-2.5 mb-2.5">
      <span className="text-xs w-28 shrink-0" style={{ color: 'var(--text2)' }}>{label}</span>
      <div className="flex-1 rounded h-1.5 overflow-hidden" style={{ background: 'var(--bg3)' }}>
        <div
          className="h-full rounded transition-all duration-700"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
      <span className="text-xs w-7 text-right" style={{ color: 'var(--text)' }}>{value}</span>
    </div>
  )
}

// ── Metric Card ───────────────────────────────────────────────────────────────
export function MetricCard({ label, value, color = 'var(--blue)', sub }: {
  label: string; value: string | number; color?: string; sub?: string
}) {
  return (
    <div className="rounded-xl p-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
      <div className="text-xs uppercase tracking-widest mb-1.5" style={{ color: 'var(--text3)', letterSpacing: '0.06em' }}>{label}</div>
      <div className="font-bold text-2xl" style={{ color }}>{value}</div>
      {sub && <div className="text-xs mt-1" style={{ color: 'var(--text2)' }}>{sub}</div>}
    </div>
  )
}

// ── Section Heading ───────────────────────────────────────────────────────────
export function SectionHead({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-bold text-sm" style={{ color: 'var(--text)' }}>{title}</h2>
      {right}
    </div>
  )
}

// ── Tag ───────────────────────────────────────────────────────────────────────
export function Tag({ children, variant = 'purple' }: { children: ReactNode; variant?: 'purple'|'blue'|'green'|'amber'|'red'|'pink' }) {
  return <span className={`tag tag-${variant}`}>{children}</span>
}

// ── LevelBadge ────────────────────────────────────────────────────────────────
export function LevelBadge({ level }: { level: 'Junior'|'Mid-Level'|'Senior' }) {
  const cls = level === 'Senior' ? 'level-senior' : level === 'Mid-Level' ? 'level-mid' : 'level-junior'
  return <span className={`level-badge ${cls}`}>{level}</span>
}

// ── FeedbackCard ──────────────────────────────────────────────────────────────
export function FeedbackCard({ severity, title, wrong, impact, fix }: {
  severity: 'critical'|'warning'|'minor'; title: string;
  wrong: string; impact: string; fix: string
}) {
  const cls = severity === 'critical' ? 'feedback-critical' : severity === 'warning' ? 'feedback-warning' : 'feedback-minor'
  const tagV = severity === 'critical' ? 'red' : severity === 'warning' ? 'amber' : 'green'
  const label = severity.toUpperCase()
  return (
    <div className={`${cls} rounded-xl p-4 mb-3`}>
      <div className="flex items-center gap-2.5 mb-3">
        <Tag variant={tagV as any}>{label}</Tag>
        <span className="font-bold text-sm" style={{ color: 'var(--text)' }}>{title}</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[["What's Wrong", wrong], ["Why It Matters", impact], ["How to Fix", fix]].map(([h, v]) => (
          <div key={h}>
            <div className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--text3)', fontSize: '10px' }}>{h}</div>
            <div className="text-xs leading-relaxed" style={{ color: 'var(--text2)' }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Accordion ─────────────────────────────────────────────────────────────────
import { useState } from 'react'
export function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="rounded-xl mb-2 overflow-hidden" style={{ border: '1px solid var(--border)' }}>
      <div
        className="flex items-center justify-between px-4 py-3.5 cursor-pointer transition-colors"
        style={{ background: 'var(--card)' }}
        onClick={() => setOpen(!open)}
        onMouseEnter={e => (e.currentTarget.style.background = 'var(--card2)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'var(--card)')}
      >
        <span className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{title}</span>
        <span className="text-xs transition-transform duration-200" style={{ color: 'var(--text3)', transform: open ? 'rotate(180deg)' : 'rotate(0)' }}>▼</span>
      </div>
      {open && (
        <div className="px-4 py-3.5" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
          {children}
        </div>
      )}
    </div>
  )
}

// ── JobCard ───────────────────────────────────────────────────────────────────
export function JobCard({ role, company, location, match, salary, remote }: {
  role: string; company: string; location: string; match: number; salary: string; remote: boolean
}) {
  const color = match >= 80 ? 'var(--green)' : match >= 65 ? 'var(--amber)' : 'var(--red)'
  return (
    <div
      className="rounded-xl p-4 cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--blue)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      <div className="flex justify-between items-start mb-2.5">
        <div>
          <div className="font-bold text-sm" style={{ color: 'var(--text)' }}>{role}</div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--text2)' }}>{company} · {location}</div>
        </div>
        <div className="text-right">
          <div className="font-bold text-lg" style={{ color }}>{match}%</div>
          <div className="text-xs" style={{ color: 'var(--text3)' }}>match</div>
        </div>
      </div>
      <div className="rounded h-1.5 overflow-hidden mb-2.5" style={{ background: 'var(--bg3)' }}>
        <div className="h-full rounded" style={{ width: `${match}%`, background: color }} />
      </div>
      <div className="flex gap-1.5 flex-wrap">
        <Tag variant={remote ? 'blue' : 'green'}>{remote ? 'Remote' : 'Onsite'}</Tag>
        <Tag variant="purple">{salary}</Tag>
      </div>
    </div>
  )
}
