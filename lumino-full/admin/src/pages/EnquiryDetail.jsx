import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const STATUS_OPTS = ['new', 'replied', 'closed']
const STATUS_STYLES = {
  new:     'bg-accent/12 text-accent border-accent/20',
  replied: 'bg-teal/12 text-teal border-teal/20',
  closed:  'bg-dim/20 text-muted border-dim/20',
}

export default function EnquiryDetail() {
  const { id }        = useParams()
  const navigate      = useNavigate()
  const { authFetch } = useAuth()
  const [eq, setEq]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [toast, setToast]     = useState('')

  useEffect(() => {
    authFetch(`/enquiries/${id}`)
      .then(r => r.json())
      .then(setEq)
      .finally(() => setLoading(false))
  }, [id])

  const updateStatus = async (status) => {
    setSaving(true)
    await authFetch(`/enquiries/${id}/status`, {
      method: 'PATCH', body: JSON.stringify({ status }),
    })
    setEq(e => ({ ...e, status }))
    showToast('Status updated')
    setSaving(false)
  }

  const deleteAndBack = async () => {
    if (!confirm('Delete this enquiry permanently?')) return
    await authFetch(`/enquiries/${id}`, { method: 'DELETE' })
    navigate('/enquiries')
  }

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-7 h-7 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  )

  if (!eq) return (
    <div className="p-8 text-center text-muted">Enquiry not found. <Link to="/enquiries" className="text-accent no-underline">Back</Link></div>
  )

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Toast */}
      {toast && (
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="fixed top-5 right-5 z-50 bg-teal/20 border border-teal/30 text-teal text-[0.78rem]
            px-4 py-2.5 rounded-lg font-mono">
          ✓ {toast}
        </motion.div>
      )}

      {/* Back */}
      <Link to="/enquiries" className="flex items-center gap-2 text-muted hover:text-white text-[0.8rem]
        transition-colors no-underline mb-6 w-fit">
        ← Back to Enquiries
      </Link>

      <div className="grid md:grid-cols-[1fr_280px] gap-6">
        {/* Main */}
        <div className="flex flex-col gap-5">
          <div className="bg-surface border border-white/[0.07] rounded-xl p-6">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h1 className="font-syne font-bold text-xl text-white mb-1">{eq.first} {eq.last}</h1>
                <a href={`mailto:${eq.email}`} className="text-accent text-[0.82rem] no-underline hover:underline">
                  {eq.email}
                </a>
              </div>
              <span className={`font-mono text-[0.6rem] tracking-wide uppercase px-3 py-1.5 rounded-lg border ${STATUS_STYLES[eq.status]}`}>
                {eq.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-5">
              {[
                { label: 'Company', val: eq.company || '—' },
                { label: 'Service', val: eq.service || '—' },
                { label: 'Received', val: eq.created_at?.slice(0, 16).replace('T', ' ') || '—' },
                { label: 'ID', val: `#${eq.id}` },
              ].map(({ label, val }) => (
                <div key={label}>
                  <p className="font-mono text-[0.55rem] tracking-widest uppercase text-dim mb-1">{label}</p>
                  <p className="text-[0.82rem] text-white">{val}</p>
                </div>
              ))}
            </div>

            {eq.brief && (
              <div>
                <p className="font-mono text-[0.55rem] tracking-widest uppercase text-dim mb-2">Project Brief</p>
                <p className="text-[0.85rem] text-white/80 leading-relaxed bg-bg/60 border border-white/[0.06]
                  rounded-lg p-4 whitespace-pre-wrap">{eq.brief}</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">
          {/* Status */}
          <div className="bg-surface border border-white/[0.07] rounded-xl p-5">
            <p className="font-mono text-[0.55rem] tracking-widest uppercase text-dim mb-3">Update Status</p>
            <div className="flex flex-col gap-2">
              {STATUS_OPTS.map(s => (
                <button key={s} onClick={() => updateStatus(s)} disabled={saving || eq.status === s}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-[0.78rem] font-medium transition-all duration-200
                    ${eq.status === s
                      ? STATUS_STYLES[s] + ' opacity-100'
                      : 'bg-transparent border-white/[0.08] text-muted hover:text-white hover:border-white/20'}`}>
                  <span className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: s === 'new' ? '#4F8EF7' : s === 'replied' ? '#3ECFA0' : '#454A5E' }} />
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                  {eq.status === s && <span className="ml-auto text-[0.6em]">✓</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-surface border border-white/[0.07] rounded-xl p-5">
            <p className="font-mono text-[0.55rem] tracking-widest uppercase text-dim mb-3">Actions</p>
            <div className="flex flex-col gap-2">
              <a href={`mailto:${eq.email}?subject=Re: Your Lumino Press Enquiry`}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-accent/10 border border-accent/20
                  text-accent text-[0.78rem] hover:bg-accent/20 transition-colors no-underline">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Reply via Email
              </a>
              <button onClick={deleteAndBack}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-red/10 border border-red/20
                  text-red text-[0.78rem] hover:bg-red/20 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/>
                </svg>
                Delete Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
