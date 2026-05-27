'use client'
import { usePathname } from 'next/navigation'
import { Bell, ChevronDown, Settings, LogOut, User } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

const pageTitles: Record<string, string> = {
  '/dashboard':   'Dashboard',
  '/analysis':    'GitHub Analysis',
  '/reports':     'Detailed Report',
  '/skill-gap':   'Skill Gap & Job Match',
  '/roadmap':     'Roadmap & Resume',
  '/jobs':        'Job Matches',
  '/leaderboard': 'Leaderboard',
  '/profile':     'Profile',
}

export default function Navbar({ sidebarWidth = 220 }: { sidebarWidth?: number }) {
  const pathname = usePathname()
  const title = pageTitles[pathname] ?? 'DEV LAB'
  const [dropdown, setDropdown] = useState(false)

  return (
    <header
      className="fixed top-0 right-0 z-40 flex items-center justify-between px-6"
      style={{
        left: sidebarWidth,
        height: 64,
        background: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <h1 className="font-bold text-base" style={{ color: 'var(--text)' }}>{title}</h1>

      <div className="flex items-center gap-3">
        <span className="tag tag-purple text-xs">Mid-Level Dev</span>

        <button
          className="relative p-2 rounded-lg transition-colors hover:bg-black/5"
          style={{ background: 'transparent', border: 'none', color: 'var(--text2)', cursor: 'pointer' }}
        >
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--purple)' }} />
        </button>

        <div className="relative">
          <button
            className="flex items-center gap-2 cursor-pointer rounded-lg px-2 py-1.5 transition-colors hover:bg-black/5"
            style={{ background: 'transparent', border: 'none' }}
            onClick={() => setDropdown(!dropdown)}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white shrink-0"
              style={{ background: 'var(--brand-1)' }}
            >
              AC
            </div>
            <span className="text-sm" style={{ color: 'var(--text2)' }}>Alex Chen</span>
            <ChevronDown size={14} style={{ color: 'var(--text3)' }} />
          </button>

          {dropdown && (
            <div
              className="absolute right-0 top-full mt-1.5 rounded-xl py-1 w-44 z-50"
              style={{ background: 'var(--card2)', border: '1px solid var(--border2)', boxShadow: '0 10px 25px var(--bg2)' }}
            >
              {[
                { href: '/profile',   label: 'Profile',  Icon: User },
                { href: '/settings',  label: 'Settings', Icon: Settings },
              ].map(({ href, label, Icon }) => (
                <Link key={href} href={href} onClick={() => setDropdown(false)}>
                  <div className="flex items-center gap-2.5 px-4 py-2.5 cursor-pointer transition-colors hover:bg-black/5 text-sm" style={{ color: 'var(--text2)' }}>
                    <Icon size={14} />
                    {label}
                  </div>
                </Link>
              ))}
              <div className="my-1" style={{ height: 1, background: 'var(--border)' }} />
              <Link href="/landing" onClick={() => setDropdown(false)}>
                <div className="flex items-center gap-2.5 px-4 py-2.5 cursor-pointer transition-colors hover:bg-black/5 text-sm" style={{ color: 'var(--red)' }}>
                  <LogOut size={14} />
                  Log Out
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
