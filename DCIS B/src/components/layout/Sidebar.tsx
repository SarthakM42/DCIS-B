'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, GitBranch, FileText, TrendingUp,
  Briefcase, Map, User, Trophy, ChevronLeft, ChevronRight, Menu
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { href: '/dashboard',   label: 'Dashboard',  icon: LayoutDashboard },
  { href: '/analysis',    label: 'Analysis',   icon: GitBranch },
  { href: '/reports',     label: 'Reports',    icon: FileText },
  { divider: true },
  { href: '/skill-gap',   label: 'Skill Gap',  icon: TrendingUp },
  { href: '/roadmap',     label: 'Roadmap',    icon: Map },
  { href: '/jobs',        label: 'Jobs',       icon: Briefcase },
  { divider: true },
  { href: '/leaderboard', label: 'Leaderboard',icon: Trophy },
  { href: '/profile',     label: 'Profile',    icon: User },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className="fixed left-0 top-0 bottom-0 z-50 flex flex-col transition-all duration-300"
      style={{
        width: collapsed ? '64px' : '220px',
        background: 'var(--bg2)',
        borderRight: '1px solid var(--border)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-5" style={{ borderBottom: '1px solid var(--border)', minHeight: '64px' }}>
        <div
          className="flex items-center justify-center rounded-lg shrink-0 font-extrabold text-sm text-white"
          style={{ width: 32, height: 32, background: 'var(--brand-1)' }}
        >
          DL
        </div>
        {!collapsed && (
          <span className="font-bold text-base gradient-text whitespace-nowrap">DEV LAB</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-2">
        {navItems.map((item, i) => {
          if ('divider' in item) return (
            <div key={i} className="my-2.5" style={{ height: 1, background: 'var(--border)' }} />
          )
          const Icon = item.icon!
          const active = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link key={item.href} href={item.href!}>
              <div
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg mb-0.5 cursor-pointer transition-all duration-200 text-sm font-medium"
                style={{
                  color: active ? '#fff' : 'var(--text2)',
                  background: active ? 'var(--blue)' : 'transparent',
                  border: active ? '1px solid var(--blue)' : '1px solid transparent',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--bg3)' }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
              >
                <Icon size={16} className="shrink-0" />
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center py-3 cursor-pointer transition-colors hover:bg-white/5"
        style={{ borderTop: '1px solid var(--border)', color: 'var(--text3)', background: 'transparent', border: 'none', width: '100%' }}
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  )
}
