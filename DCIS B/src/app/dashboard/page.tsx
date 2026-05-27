import DashboardLayout from '@/components/layout/DashboardLayout'
import { MetricCard, Card, Card2, SectionHead, Tag, LevelBadge } from '@/components/ui'

const insights = [
  { color: 'var(--red)',   title: 'No JWT token expiration handling', desc: 'Found in 3 repos — security risk' },
  { color: 'var(--amber)', title: 'Test coverage critically low',      desc: 'Only 18% of functions tested' },
  { color: 'var(--amber)', title: 'Monolithic architecture pattern',   desc: 'Lack of service separation' },
  { color: 'var(--green)', title: 'Consistent naming conventions',     desc: 'Strong across all projects' },
]

const bars = [
  { label: 'Frontend',   val: 78 },
  { label: 'Backend',    val: 61 },
  { label: 'Sys Design', val: 41 },
  { label: 'Testing',    val: 30 },
  { label: 'Security',   val: 45 },
]

export default function DashboardPage() {
  return (
    <DashboardLayout>
      {/* Welcome */}
      <div className="mb-6">
        <h1 className="font-extrabold text-2xl mb-1">Welcome back, Alex 👋</h1>
        <p className="text-sm" style={{ color: 'var(--text2)' }}>Last analyzed: 2 hours ago · 12 repositories</p>
      </div>

      {/* Score + Metrics */}
      <div className="grid gap-5 mb-5" style={{ gridTemplateColumns: 'auto 1fr' }}>
        <Card className="flex flex-col items-center justify-center px-10 py-8" style={{ background: 'var(--card2)', borderColor: 'var(--border2)' }}>
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text3)', letterSpacing: '.06em' }}>Overall Skill Score</div>
          <div className="font-extrabold gradient-text" style={{ fontSize: 64, lineHeight: 1 }}>72</div>
          <div className="text-sm mt-1 mb-3" style={{ color: 'var(--text2)' }}>/100</div>
          <div className="flex gap-2"><LevelBadge level="Mid-Level" /><Tag variant="blue">Top 35%</Tag></div>
        </Card>

        <div className="grid grid-cols-2 gap-3.5">
          {[
            { label: 'Code Quality', value: 78, color: 'var(--blue)',   pct: 78 },
            { label: 'Architecture', value: 61, color: 'var(--purple)', pct: 61 },
            { label: 'Security',     value: 45, color: 'var(--amber)',  pct: 45 },
            { label: 'Testing',      value: 32, color: 'var(--red)',    pct: 32 },
          ].map(m => (
            <div key={m.label} className="rounded-xl p-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="text-xs uppercase tracking-wider mb-1.5" style={{ color: 'var(--text3)', fontSize: '10px', letterSpacing: '.06em' }}>{m.label}</div>
              <div className="font-bold text-2xl mb-2" style={{ color: m.color }}>{m.value}</div>
              <div className="rounded h-1.5 overflow-hidden" style={{ background: 'var(--bg3)' }}>
                <div className="h-full rounded transition-all duration-700" style={{ width: `${m.pct}%`, background: m.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Skill Chart */}
        <Card>
          <SectionHead title="Skill Breakdown" />
          <div className="flex items-end gap-2 h-28 px-1">
            {bars.map(b => (
              <div key={b.label} className="flex-1 flex flex-col items-center">
                <div className="w-full rounded-t transition-all" style={{ height: `${b.val * 1.2}px`, background: 'var(--blue)', borderRadius: '4px 4px 0 0' }} />
                <div className="text-xs mt-1.5" style={{ color: 'var(--text3)', fontSize: '10px' }}>{b.label}</div>
                <div className="text-xs" style={{ color: 'var(--text3)', fontSize: '10px' }}>{b.val}%</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Insights */}
        <Card>
          <SectionHead title="Key Insights" />
          {insights.map(ins => (
            <div key={ins.title} className="flex gap-3 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
              <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: ins.color }} />
              <div>
                <div className="text-sm font-semibold mb-0.5">{ins.title}</div>
                <div className="text-xs" style={{ color: 'var(--text2)' }}>{ins.desc}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="mt-5">
        <SectionHead title="Recent Activity" />
        <div className="grid grid-cols-2 gap-3.5">
          <Card2>
            <div className="text-xs mb-1.5" style={{ color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.06em', fontSize: '10px' }}>Last Analyzed Repo</div>
            <div className="font-bold text-sm mb-1">ecommerce-api</div>
            <div className="text-xs" style={{ color: 'var(--text2)' }}>Node.js · 2 hrs ago · Score: 68/100</div>
          </Card2>
          <Card2>
            <div className="text-xs mb-1.5" style={{ color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.06em', fontSize: '10px' }}>Last Report</div>
            <div className="font-bold text-sm mb-1">Full Skill Analysis</div>
            <div className="text-xs" style={{ color: 'var(--text2)' }}>Generated today · 8 critical issues</div>
          </Card2>
        </div>
      </Card>
    </DashboardLayout>
  )
}
