'use client'
import Link from 'next/link'

export default function LandingPage() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', overflow: 'hidden' }}>
      {/* BG glow */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 30% 30%,rgba(37,99,235,.05) 0%,transparent 60%),radial-gradient(ellipse at 70% 70%,rgba(59,130,246,.03) 0%,transparent 60%)',
      }} />

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-12 py-5 relative z-10">
        <span className="font-extrabold text-xl gradient-text">DEV LAB</span>
        <div className="flex gap-3 items-center">
          <Link href="/auth">
            <button className="px-4 py-2 rounded-lg text-sm font-semibold border transition-all hover:border-purple-500" style={{ background: 'transparent', borderColor: 'var(--border2)', color: 'var(--text2)' }}>
              Sign In
            </button>
          </Link>
          <Link href="/auth">
            <button className="px-5 py-2 rounded-lg text-sm font-bold text-white transition-all hover:-translate-y-0.5" style={{ background: 'var(--brand-1)' }}>
              Get Started Free
            </button>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-12 pt-24 pb-16 relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full mb-6" style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--blue)' }}>
          ✦ AI-Powered Developer Intelligence
        </div>
        <h1 className="font-extrabold leading-tight mb-5 max-w-3xl" style={{ fontSize: 'clamp(36px,5vw,60px)' }}>
          Stop guessing your<br />
          <span className="gradient-text">skill level. Know it.</span>
        </h1>
        <p className="text-lg mb-10 max-w-xl leading-relaxed mx-auto" style={{ color: 'var(--text2)' }}>
          AI-powered audit of your GitHub, projects, and real coding ability. Get a precise skill report in minutes.
        </p>
        <div className="flex gap-4 flex-wrap mb-16 justify-center">
          <Link href="/auth">
            <button className="px-7 py-3.5 rounded-xl text-white font-bold text-base transition-all hover:-translate-y-0.5" style={{ background: 'var(--brand-1)', boxShadow: '0 8px 30px rgba(37,99,235,0)' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 8px 30px rgba(37,99,235,.4)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 8px 30px rgba(37,99,235,0)')}
            >
              ⟢ Analyze My GitHub
            </button>
          </Link>
          <Link href="/auth">
            <button className="px-7 py-3.5 rounded-xl font-semibold text-base transition-all hover:-translate-y-0.5 text-white" style={{ background: 'var(--blue)', border: 'none' }}>
              Get My Skill Report
            </button>
          </Link>
        </div>

        {/* HOW IT WORKS */}
        <h2 className="font-bold text-2xl mb-4">How It Works</h2>
        <div className="grid grid-cols-3 gap-5 mb-14">
          {[
            ['1', 'Connect GitHub', 'Authorize with your GitHub account in one click'],
            ['2', 'Analyze Code',   'Our AI scans your repos, patterns, and architecture'],
            ['3', 'Get Report',     'Receive your precise skill score and actionable feedback'],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-xl p-6 text-center" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white mx-auto mb-3" style={{ background: 'var(--brand-1)' }}>{n}</div>
              <div className="font-semibold mb-1.5">{t}</div>
              <div className="text-xs leading-relaxed" style={{ color: 'var(--text2)' }}>{d}</div>
            </div>
          ))}
        </div>

        {/* FEATURES */}
        <h2 className="font-bold text-2xl mb-4">Features</h2>
        <div className="grid grid-cols-4 gap-4 mb-16">
          {[
            ['⌬', 'Code Analysis',   'Deep analysis of code quality, patterns, and best practices'],
            ['◈', 'UI/UX Audit',     'Evaluate frontend design skills and component quality'],
            ['◎', 'Skill Ranking',   'Compare against thousands of developers worldwide'],
            ['⊛', 'Job Matching',    'Roles matched to your actual skill level'],
          ].map(([icon, t, d]) => (
            <div key={t} className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="text-2xl mb-3">{icon}</div>
              <div className="font-bold text-sm mb-1.5">{t}</div>
              <div className="text-xs leading-relaxed" style={{ color: 'var(--text2)' }}>{d}</div>
            </div>
          ))}
        </div>

        {/* DEMO PREVIEW */}
        <h2 className="font-bold text-2xl mb-4">See It In Action</h2>
        <div className="rounded-2xl p-7 mb-16 relative overflow-hidden" style={{ background: 'var(--card2)', border: '1px solid var(--border)' }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'radial-gradient(circle,rgba(37,99,235,.1),transparent 70%)', pointerEvents: 'none' }} />
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text3)', letterSpacing: '.06em' }}>Skill Score</div>
              <div className="font-extrabold gradient-text" style={{ fontSize: 52 }}>72<span style={{ fontSize: 26 }}>/100</span></div>
              <div className="flex gap-2 mt-2 flex-wrap">
                <span className="level-badge level-mid">Mid-Level</span>
                <span className="tag tag-purple">Top 35%</span>
              </div>
              <div className="mt-5 space-y-2.5">
                {[['Code Quality',78,'var(--blue)'],['Architecture',61,'var(--purple)'],['Security',45,'var(--amber)'],['Testing',32,'var(--red)']].map(([l,v,c]) => (
                  <div key={l} className="flex items-center gap-2.5">
                    <span className="text-xs w-28 shrink-0" style={{ color: 'var(--text2)' }}>{l}</span>
                    <div className="flex-1 rounded h-1.5 overflow-hidden" style={{ background: 'var(--bg3)' }}>
                      <div className="h-full rounded" style={{ width: `${v}%`, background: c as string }} />
                    </div>
                    <span className="text-xs" style={{ color: 'var(--text)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--text3)', letterSpacing: '.06em' }}>Critical Insights</div>
              <div className="feedback-critical rounded-xl p-3.5 mb-2.5">
                <div className="text-xs font-bold mb-1" style={{ color: 'var(--red)' }}>🔴 Weak Auth Implementation</div>
                <div className="text-xs" style={{ color: 'var(--text2)' }}>No JWT expiration handling detected in 3 repos</div>
              </div>
              <div className="feedback-warning rounded-xl p-3.5 mb-4">
                <div className="text-xs font-bold mb-1" style={{ color: 'var(--amber)' }}>🟡 Missing Test Coverage</div>
                <div className="text-xs" style={{ color: 'var(--text2)' }}>Only 18% of functions have unit tests</div>
              </div>
              <Link href="/auth">
                <button className="w-full py-2.5 rounded-lg text-white font-bold text-sm" style={{ background: 'var(--brand-1)' }}>
                  Start Your Audit →
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* PROBLEM / VALUE */}
        <div className="grid grid-cols-2 gap-6 mb-16">
          <div className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <h3 className="font-bold text-base mb-3" style={{ color: 'var(--red)' }}>The Problem</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>Developers misjudge their own skill level. Junior devs think they're mid-level. Mid devs don't know what's holding them back. Interviews reveal the gap — but only after you've already failed.</p>
          </div>
          <div className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <h3 className="font-bold text-base mb-3" style={{ color: 'var(--green)' }}>Our Solution</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>We analyze your actual code — not a quiz. Real repos, real patterns, real decisions. Then we give you brutal, specific feedback that tells you exactly where you stand and how to improve.</p>
          </div>
        </div>

        {/* FINAL CTA */}
        <div className="text-center py-16 border-t" style={{ borderColor: 'var(--border)' }}>
          <h2 className="font-extrabold text-3xl mb-3">Ready to know where you really stand?</h2>
          <p className="mb-7" style={{ color: 'var(--text2)' }}>Join 2,400+ developers who stopped guessing.</p>
          <Link href="/auth">
            <button className="px-10 py-4 rounded-xl text-white font-bold text-base transition-all hover:-translate-y-1" style={{ background: 'var(--brand-1)' }}>
              Start Audit — It&apos;s Free
            </button>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-12 py-10 mt-8" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div className="grid grid-cols-4 gap-8 mb-8">
          <div>
            <div className="font-extrabold text-lg gradient-text mb-2.5">DEV LAB</div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text3)' }}>AI-powered developer career intelligence. Know your real level.</p>
          </div>
          {[
            ['Product', ['Analysis','Reports','Roadmap','Jobs']],
            ['Company', ['About','Blog','Careers','Press']],
            ['Contact', ['hello@devlab.ai','GitHub','Twitter','Discord']],
          ].map(([h, items]) => (
            <div key={h as string}>
              <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--text2)', letterSpacing: '.06em' }}>{h}</div>
              {(items as string[]).map(item => (
                <div key={item} className="text-xs leading-loose cursor-pointer transition-colors hover:text-white" style={{ color: 'var(--text3)' }}>{item}</div>
              ))}
            </div>
          ))}
        </div>
        <div className="text-center text-xs pt-5" style={{ color: 'var(--text3)', borderTop: '1px solid var(--border)' }}>
          © 2026 DEV LAB. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
