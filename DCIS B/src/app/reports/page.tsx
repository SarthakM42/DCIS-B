import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, Card2, FeedbackCard, Accordion, Tag, LevelBadge } from '@/components/ui'

export default function ReportsPage() {
  return (
    <DashboardLayout>
      {/* Summary */}
      <div className="flex gap-5 mb-6 flex-wrap">
        <Card className="shrink-0 text-center px-10 py-8" style={{ background: 'linear-gradient(135deg,rgba(108,63,232,.2),rgba(79,142,247,.1))', borderColor: 'rgba(108,63,232,.4)' }}>
          <div className="text-xs uppercase mb-1.5" style={{ color: 'var(--text3)', letterSpacing: '.06em', fontSize: '10px' }}>Skill Score</div>
          <div className="font-extrabold gradient-text" style={{ fontSize: 44 }}>72</div>
          <LevelBadge level="Mid-Level" />
          <div className="text-xs mt-2" style={{ color: 'var(--text2)' }}>Better than 65% of developers</div>
        </Card>
        <div className="flex flex-col gap-3 flex-1 min-w-48">
          <Card2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>
              Your code shows mid-level fundamentals with clear gaps in testing, security, and architecture. You're consistent in naming and frontend quality, but backend concerns need serious attention before you target senior roles.
            </p>
          </Card2>
          <div className="flex gap-2 flex-wrap">
            <Tag variant="green">✓ Consistent naming</Tag>
            <Tag variant="green">✓ Component reuse</Tag>
            <Tag variant="red">✗ Weak auth</Tag>
            <Tag variant="red">✗ No tests</Tag>
          </div>
        </div>
      </div>

      {/* Critical Issues */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-sm" style={{ color: 'var(--text)' }}>Critical Issues</h2>
        <Tag variant="red">3 critical</Tag>
      </div>

      <FeedbackCard
        severity="critical"
        title="Weak Authentication Implementation"
        wrong="No JWT token expiration handling anywhere in auth-service"
        impact="Sessions never invalidate — session hijacking is trivially easy"
        fix="Implement JWT expiresIn + refresh token rotation strategy"
      />
      <FeedbackCard
        severity="critical"
        title="Hardcoded Secrets in Source"
        wrong="DB passwords and API keys found literally in config/db.js"
        impact="Entire infrastructure can be compromised from GitHub"
        fix="Move all secrets to .env, add to .gitignore, use dotenv"
      />
      <FeedbackCard
        severity="warning"
        title="Zero Test Coverage on Core Logic"
        wrong="Only 18% coverage — no tests on payment or auth routes"
        impact="Every refactor is a gamble — no safety net for regressions"
        fix="Start with Jest + Supertest on critical API routes, target 60%"
      />
      <FeedbackCard
        severity="minor"
        title="Function Length Exceeds Best Practices"
        wrong="createOrder() is 120+ lines handling 6 different concerns"
        impact="Untestable, unmaintainable — will cause regressions"
        fix="Split into validateOrder, persistOrder, notifyUser, processPayment"
      />

      {/* Impact Section */}
      <Card className="mt-5" style={{ background: 'linear-gradient(135deg,rgba(52,211,153,.05),rgba(79,142,247,.05))', borderColor: 'rgba(52,211,153,.2)' }}>
        <h2 className="font-bold text-sm mb-3" style={{ color: 'var(--text)' }}>Impact: How to Level Up</h2>
        {[
          ['Fixing auth + secrets issues alone moves you from Junior-Mid to Solid Mid', ['amber','blue']],
          ['Adding test coverage + architecture improvements gets you to Senior',       ['blue','green']],
        ].map(([text, levels]) => (
          <div key={text as string} className="flex items-center gap-3 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
            <span className="text-lg">→</span>
            <div className="text-sm" style={{ color: 'var(--text2)' }}>{text as string}</div>
          </div>
        ))}
      </Card>

      {/* Code-Level Insights */}
      <div className="mt-6">
        <h2 className="font-bold text-sm mb-3" style={{ color: 'var(--text)' }}>Code-Level Insights</h2>
        <Accordion title="Security Issues" defaultOpen>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>
            In <code style={{ background: 'var(--bg3)', padding: '1px 5px', borderRadius: 3, fontSize: 11 }}>routes/auth.js:L23</code>:{' '}
            <code style={{ background: 'var(--bg3)', padding: '1px 5px', borderRadius: 3, fontSize: 11 }}>jwt.sign(payload, secret)</code>{' '}
            is missing the <code style={{ background: 'var(--bg3)', padding: '1px 5px', borderRadius: 3, fontSize: 11 }}>expiresIn</code> option, creating immortal tokens. Any stolen token is valid indefinitely.
          </p>
        </Accordion>
        <Accordion title="Architecture Issues">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>
            Business logic lives directly in route handlers. No service layer, no repository pattern. When requirements change, you&apos;ll rewrite every controller. Extract services:{' '}
            <code style={{ background: 'var(--bg3)', padding: '1px 5px', borderRadius: 3, fontSize: 11 }}>services/userService.js</code>
          </p>
        </Accordion>
        <Accordion title="Code Quality Issues">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>
            Functions averaging 60+ lines. Single responsibility principle not applied.{' '}
            <code style={{ background: 'var(--bg3)', padding: '1px 5px', borderRadius: 3, fontSize: 11 }}>createOrder()</code>{' '}
            handles validation, DB write, email, and payment — split these into separate functions.
          </p>
        </Accordion>
      </div>

      {/* Project Breakdown */}
      <div className="mt-6">
        <h2 className="font-bold text-sm mb-3" style={{ color: 'var(--text)' }}>Project-wise Breakdown</h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { name: 'ecommerce-api',   score: 68, issues: ['Hardcoded secrets','No tests'],             strengths: ['Naming','REST structure'] },
            { name: 'react-portfolio', score: 82, issues: ['No error boundaries','Missing prop types'], strengths: ['Clean components','Responsive'] },
            { name: 'auth-service',    score: 51, issues: ['No JWT expiry','No rate limiting'],         strengths: ['Modular routes'] },
          ].map(p => (
            <Card key={p.name}>
              <div className="font-bold text-sm mb-1.5">{p.name}</div>
              <div className="font-bold text-xl mb-3" style={{ color: p.score >= 75 ? 'var(--green)' : p.score >= 60 ? 'var(--amber)' : 'var(--red)' }}>{p.score}/100</div>
              <div className="text-xs mb-1" style={{ color: 'var(--red)' }}>Issues:</div>
              {p.issues.map(i => <div key={i} className="text-xs mb-0.5" style={{ color: 'var(--text2)' }}>• {i}</div>)}
              <div className="text-xs mt-2 mb-1" style={{ color: 'var(--green)' }}>Strengths:</div>
              {p.strengths.map(s => <div key={s} className="text-xs mb-0.5" style={{ color: 'var(--text2)' }}>• {s}</div>)}
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
