'use client'
import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, Tag, SectionHead } from '@/components/ui'

const repos = [
  { id: 'ecommerce-api',   desc: 'REST API for e-commerce platform',    stack: ['Node.js','Express','MongoDB'], updated: '2 hrs ago',  score: 68, color: 'var(--amber)' },
  { id: 'react-portfolio', desc: 'Personal developer portfolio site',    stack: ['React','Tailwind'],            updated: '3 days ago', score: 82, color: 'var(--green)' },
  { id: 'auth-service',    desc: 'Authentication microservice',          stack: ['Node.js','JWT'],               updated: '1 week ago', score: 51, color: 'var(--red)'   },
]

type ATab = 'overview'|'quality'|'security'|'arch'

export default function AnalysisPage() {
  const [activeRepo, setActiveRepo] = useState(repos[0])
  const [tab, setTab] = useState<ATab>('overview')

  return (
    <DashboardLayout>
      <div className="grid gap-5" style={{ gridTemplateColumns: '1fr 1.4fr' }}>
        {/* Repo List */}
        <div>
          <SectionHead title="Repositories" right={<Tag variant="purple">12 repos</Tag>} />
          <div className="flex flex-col gap-2.5">
            {repos.map(repo => (
              <div key={repo.id} onClick={() => { setActiveRepo(repo); setTab('overview') }}
                className="rounded-xl p-4 cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'var(--card)', border: `1px solid ${activeRepo.id === repo.id ? 'var(--purple)' : 'var(--border)'}`, boxShadow: activeRepo.id === repo.id ? 'inset 0 0 0 1px rgba(108,63,232,.3)' : 'none' }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm">{repo.id}</span>
                  <span className="tag" style={{ background: `var(--bg2)`, border: `1px solid ${repo.color}`, color: repo.color, padding: '2px 8px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>{repo.score}</span>
                </div>
                <div className="text-xs mb-2" style={{ color: 'var(--text2)' }}>{repo.desc}</div>
                <div className="flex gap-1.5 flex-wrap mb-2">
                  {repo.stack.map(s => <Tag key={s} variant="purple">{s}</Tag>)}
                </div>
                <div className="text-xs mb-2" style={{ color: 'var(--text3)' }}>Updated {repo.updated}</div>
                <div className="rounded h-1.5 overflow-hidden" style={{ background: 'var(--bg3)' }}>
                  <div className="h-full rounded" style={{ width: `${repo.score}%`, background: repo.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Panel */}
        <div>
          <SectionHead title={activeRepo.id} />
          {/* Tabs */}
          <div className="flex gap-1 rounded-lg p-1 mb-4" style={{ background: 'var(--bg3)' }}>
            {(['overview','quality','security','arch'] as ATab[]).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="flex-1 py-2 rounded-md text-xs font-medium transition-all capitalize"
                style={{ background: tab===t ? 'var(--blue)' : 'transparent', border: 'none', cursor: 'pointer', color: tab===t ? '#FFFFFF' : 'var(--text2)' }}>
                {t === 'overview' ? 'Overview' : t === 'quality' ? 'Code Quality' : t === 'security' ? 'Security' : 'Architecture'}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="grid grid-cols-2 gap-3">
              {[['Repos Analyzed','12','var(--blue)'],['Avg Quality','67','var(--purple)'],['Strongest','Naming','var(--green)'],['Weakest','Testing','var(--red)']].map(([l,v,c]) => (
                <div key={l} className="rounded-xl p-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                  <div className="text-xs uppercase mb-1.5" style={{ color: 'var(--text3)', fontSize: '10px', letterSpacing: '.06em' }}>{l}</div>
                  <div className="font-bold text-2xl" style={{ color: c }}>{v}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'quality' && (
            <Card>
              {[['Modularity',64,'var(--purple)'],['Naming Conventions',88,'var(--green)'],['Documentation',42,'var(--amber)'],['Test Coverage',18,'var(--red)']].map(([l,v,c]) => (
                <div key={l} className="flex items-center gap-2.5 mb-3">
                  <span className="text-xs shrink-0" style={{ color: 'var(--text2)', width: 130 }}>{l}</span>
                  <div className="flex-1 rounded h-1.5 overflow-hidden" style={{ background: 'var(--bg3)' }}>
                    <div className="h-full rounded" style={{ width: `${v}%`, background: c as string }} />
                  </div>
                  <span className="text-xs w-6 text-right" style={{ color: 'var(--text)' }}>{v}</span>
                </div>
              ))}
            </Card>
          )}

          {tab === 'security' && (
            <div className="flex flex-col gap-2.5">
              {[
                ['critical','Hardcoded secrets detected','Found in config/db.js — API keys exposed in source'],
                ['critical','No input validation in API routes','POST /user and /order routes lack Zod/Joi validation'],
                ['warning','JWT tokens never expire','No expiresIn option set on token generation'],
              ].map(([sev,t,d]) => (
                <div key={t} className={`feedback-${sev} rounded-xl p-4`}>
                  <div className="text-xs font-bold mb-1" style={{ color: sev==='critical' ? 'var(--red)' : 'var(--amber)' }}>
                    {sev==='critical'?'🔴':'🟡'} {t}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text2)' }}>{d}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'arch' && (
            <div className="flex flex-col gap-2.5">
              {[
                ['Monolithic structure detected','All business logic in single controllers/ directory — no service layer'],
                ['Lack of separation of concerns','Database queries mixed directly into route handlers'],
                ['No repository pattern','DB access scattered — no abstraction between routes and MongoDB'],
              ].map(([t,d]) => (
                <Card key={t}>
                  <div className="font-semibold text-sm mb-1.5">{t}</div>
                  <div className="text-xs" style={{ color: 'var(--text2)' }}>{d}</div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
