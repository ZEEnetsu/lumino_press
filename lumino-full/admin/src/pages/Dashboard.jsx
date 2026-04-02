import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const STATUS_COLORS = { new: '#4F8EF7', replied: '#3ECFA0', closed: '#454A5E' }
const STATUS_BG     = { new: 'bg-accent/12 text-accent border-accent/20', replied: 'bg-teal/12 text-teal border-teal/20', closed: 'bg-dim/20 text-muted border-dim/20' }

function StatCard({ label, value, icon, color, sub, delay }) {
  return (
    <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
      transition={{ delay, duration:0.45, ease:[0.22,1,0.36,1] }}
      className="bg-surface border border-white/[0.07] rounded-xl p-5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[2px] rounded-t-xl"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center border border-white/[0.08]"
          style={{ color, background: `${color}18` }}>{icon}</div>
      </div>
      <p className="font-syne font-bold text-2xl text-white mb-0.5">{value}</p>
      <p className="font-mono text-[0.58rem] tracking-widest uppercase text-muted">{label}</p>
      {sub && <p className="text-[0.7rem] text-dim mt-1">{sub}</p>}
    </motion.div>
  )
}

function MiniBar({ day, count, max }) {
  const pct = max > 0 ? (count / max) * 100 : 0
  return (
    <div className="flex flex-col items-center gap-1.5 flex-1">
      <div className="w-full bg-white/[0.04] rounded-sm relative" style={{ height: 56 }}>
        <div className="absolute bottom-0 left-0 right-0 rounded-sm bg-accent/50 transition-all duration-500"
          style={{ height: `${pct}%` }} />
      </div>
      <span className="font-mono text-[0.5rem] text-dim">{day?.slice(5)}</span>
    </div>
  )
}

export default function Dashboard() {
  const { authFetch } = useAuth()
  const [stats, setStats]       = useState(null)
  const [recent, setRecent]     = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    Promise.all([
      authFetch('/enquiries/stats/summary').then(r => r.json()),
      authFetch('/enquiries?limit=5').then(r => r.json()),
    ]).then(([s, e]) => {
      setStats(s); setRecent(e.data || [])
    }).finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  )

  const maxDay = stats ? Math.max(...(stats.daily?.map(d => d.count) || [1]), 1) : 1

  // Fill last 7 days
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    const found = stats?.daily?.find(x => x.day === key)
    days.push({ day: key, count: found?.count || 0 })
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-syne font-bold text-2xl text-white mb-1">Dashboard</h1>
        <p className="text-muted text-[0.82rem]">Overview of your Lumino Press admin panel.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard delay={0}    label="Total Enquiries" value={stats?.total || 0}   color="#4F8EF7"
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>}
          sub="All time" />
        <StatCard delay={0.06} label="New"             value={stats?.new || 0}     color="#4F8EF7"
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>}
          sub="Awaiting reply" />
        <StatCard delay={0.12} label="Replied"         value={stats?.replied || 0} color="#3ECFA0"
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
          sub="In progress" />
        <StatCard delay={0.18} label="Closed"          value={stats?.closed || 0}  color="#7B5CF0"
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>}
          sub="Completed" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Bar chart */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
          transition={{ delay:0.22 }}
          className="lg:col-span-2 bg-surface border border-white/[0.07] rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-syne font-semibold text-white text-sm mb-0.5">Enquiries This Week</h3>
              <p className="font-mono text-[0.58rem] text-muted uppercase tracking-widest">Last 7 days</p>
            </div>
            <span className="font-syne font-bold text-2xl text-white">
              {days.reduce((s, d) => s + d.count, 0)}
            </span>
          </div>
          <div className="flex gap-2 items-end h-16">
            {days.map((d, i) => <MiniBar key={i} {...d} max={maxDay} />)}
          </div>
        </motion.div>

        {/* By service */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
          transition={{ delay:0.28 }}
          className="bg-surface border border-white/[0.07] rounded-xl p-6">
          <h3 className="font-syne font-semibold text-white text-sm mb-4">By Service</h3>
          <div className="flex flex-col gap-3">
            {(stats?.byService || []).slice(0, 5).map(({ service, count }, i) => {
              const total = stats?.total || 1
              const pct   = Math.round((count / total) * 100)
              return (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <span className="text-[0.72rem] text-muted truncate max-w-[140px]">{service}</span>
                    <span className="font-mono text-[0.62rem] text-white">{count}</span>
                  </div>
                  <div className="w-full h-1 bg-white/[0.05] rounded-full">
                    <div className="h-full rounded-full bg-grad-btn" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
            {(stats?.byService?.length || 0) === 0 &&
              <p className="text-dim text-[0.75rem]">No data yet</p>}
          </div>
        </motion.div>
      </div>

      {/* Recent enquiries */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
        transition={{ delay:0.3 }}
        className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.07]">
          <h3 className="font-syne font-semibold text-white text-sm">Recent Enquiries</h3>
          <Link to="/enquiries" className="font-mono text-[0.6rem] tracking-wide uppercase text-accent hover:text-white transition-colors no-underline">
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.05]">
                {['Name','Company','Service','Date','Status'].map(h => (
                  <th key={h} className="text-left px-6 py-3 font-mono text-[0.55rem] tracking-widest uppercase text-dim">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map((eq, i) => (
                <tr key={eq.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-3.5">
                    <Link to={`/enquiries/${eq.id}`} className="text-[0.82rem] text-white hover:text-accent transition-colors no-underline">
                      {eq.first} {eq.last}
                    </Link>
                  </td>
                  <td className="px-6 py-3.5 text-[0.78rem] text-muted">{eq.company || '—'}</td>
                  <td className="px-6 py-3.5 text-[0.78rem] text-muted">{eq.service || '—'}</td>
                  <td className="px-6 py-3.5 font-mono text-[0.65rem] text-dim">
                    {eq.created_at?.slice(0, 10)}
                  </td>
                  <td className="px-6 py-3.5">
                    <span className={`font-mono text-[0.58rem] tracking-wide uppercase px-2.5 py-1 rounded-md border ${STATUS_BG[eq.status] || STATUS_BG.new}`}>
                      {eq.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recent.length === 0 &&
                <tr><td colSpan={5} className="px-6 py-8 text-center text-muted text-[0.8rem]">No enquiries yet</td></tr>}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
