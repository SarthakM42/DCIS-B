import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, Card2, JobCard, Tag, SectionHead } from '@/components/ui'
import Link from 'next/link'

const skills = [
  { label: 'Frontend',     current: 78, required: 85, color: 'var(--green)' },
  { label: 'Backend',      current: 61, required: 80, color: 'var(--amber)' },
  { label: 'System Design',current: 41, required: 75, color: 'var(--red)'   },
  { label: 'Testing',      current: 30, required: 70, color: 'var(--red)'   },
  { label: 'Security',     current: 45, required: 75, color: 'var(--amber)' },
]

const jobs = [
  { role: 'Frontend Developer',  company: 'Stripe',  location: 'San Francisco', match: 87, salary: '$110K–140K', remote: true },
  { role: 'Full-Stack Engineer', company: 'Notion',  location: 'Remote',        match: 74, salary: '$120K–150K', remote: true },
  { role: 'Backend Developer',   company: 'Linear',  location: 'New York',      match: 61, salary: '$130K–160K', remote: false},
  { role: 'React Developer',     company: 'Vercel',  location: 'Remote',        match: 83, salary: '$100K–130K', remote: true },
  { role: 'Node.js Engineer',    company: 'Shopify', location: 'Toronto',       match: 69, salary: '$115K–145K', remote: true },
  { role: 'SWE Mid-Level',       company: 'GitHub',  location: 'Remote',        match: 72, salary: '$125K–155K', remote: true },
]

export default function SkillGapPage() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-2 gap-5 mb-6">
        {/* Skill Gap Chart */}
        <Card>
          <SectionHead title="Skills vs Required Level" />
          <div className="flex flex-col gap-4">
            {skills.map(s => (
              <div key={s.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span style={{ color: 'var(--text2)' }}>{s.label}</span>
                  <span>
                    <span style={{ color: s.color }}>{s.current}%</span>
                    <span style={{ color: 'var(--text3)' }}> / {s.required}%</span>
                  </span>
                </div>
                <div className="relative rounded h-2.5 overflow-hidden" style={{ background: 'var(--bg3)' }}>
                  <div className="h-full rounded transition-all duration-700" style={{ width: `${(s.current / s.required) * 100}%`, background: s.color }} />
                  <div style={{ position: 'absolute', top: 0, left: `${s.required}%`, width: 2, height: '100%', background: 'rgba(255,255,255,.2)' }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3.5" style={{ borderTop: '1px solid var(--border)' }}>
            <div className="text-xs mb-2" style={{ color: 'var(--text3)' }}>Missing Key Skills</div>
            <div className="flex gap-1.5 flex-wrap">
              <Tag variant="red">Backend testing</Tag>
              <Tag variant="red">System design</Tag>
              <Tag variant="amber">Microservices</Tag>
              <Tag variant="amber">Auth patterns</Tag>
            </div>
          </div>
        </Card>

        {/* Gap Insights */}
        <Card>
          <SectionHead title="Gap Analysis" />
          <Card2 className="mb-3">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>
              You&apos;re missing <strong style={{ color: 'var(--text)' }}>backend testing + system design</strong> for top-tier backend roles. These are gating skills for senior positions at most tech companies.
            </p>
          </Card2>
          <Card2 className="mb-4">
            <p className="text-sm" style={{ color: 'var(--green)' }}>
              Improving testing + system design boosts your job match by ~22%
            </p>
          </Card2>
          <div className="flex flex-col gap-2.5 mt-2">
            {[
              ['You are missing 3 core skills for top-tier backend roles', 'var(--red)'],
              ['"Lack of backend testing" cited in 2 job rejections this month', 'var(--amber)'],
              ['Your frontend skills qualify you for 4 senior frontend roles right now', 'var(--green)'],
            ].map(([msg, color]) => (
              <div key={msg} className="flex items-start gap-2.5 text-xs" style={{ color: 'var(--text2)' }}>
                <div className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{ background: color as string }} />
                {msg}
              </div>
            ))}
          </div>
          <Link href="/roadmap">
            <button className="w-full mt-5 py-2.5 rounded-lg text-white font-bold text-sm" style={{ background: 'var(--brand-1)', border: 'none', cursor: 'pointer' }}>
              Improve Skills → View Roadmap
            </button>
          </Link>
        </Card>
      </div>

      {/* Job Matches */}
      <SectionHead title="Jobs You Qualify For" right={<Tag variant="green">6 matches</Tag>} />
      <div className="grid grid-cols-2 gap-3.5">
        {jobs.map(j => <JobCard key={j.role + j.company} {...j} />)}
      </div>
    </DashboardLayout>
  )
}
