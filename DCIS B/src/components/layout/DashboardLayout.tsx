import Sidebar from '@/components/layout/Sidebar'
import Navbar from '@/components/layout/Navbar'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Sidebar />
      <Navbar sidebarWidth={220} />
      <main style={{ marginLeft: 220, marginTop: 64, padding: '28px', minHeight: 'calc(100vh - 64px)' }}>
        {children}
      </main>
    </div>
  )
}
