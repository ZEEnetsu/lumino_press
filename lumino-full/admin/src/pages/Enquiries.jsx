import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const STATUS_STYLES = {
  new:     'bg-accent/12 text-accent border-accent/20',
  replied: 'bg-teal/12 text-teal border-teal/20',
  closed:  'bg-dim/20 text-muted border-dim/20',
}

export default function Enquiries() {
  const { authFetch } = useAuth()
  const [data, setData]         = useState([])
  const [total, setTotal]       = useState(0)
  const [page, setPage]         = useState(1)
  const [status, setStatus]     = useState('all')
  const [search, setSearch]     = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [loading, setLoading]   = useState(true)
  const LIMIT = 15

  const load = useCallback(() => {
    setLoading(true)
    const params = new URLSearchParams({ page, limit: LIMIT, status })
    if (search) params.set('search', search)
    authFetch(`/enquiries?${params}`)
      .then(r => r.json())
      .then(d => { setData(d.data || []); setTotal(d.total || 0) })
      .finally(() => setLoading(false))
  }, [page, status, search])

  useEffect(() => { load() }, [load])

  const deleteEnquiry = async (id) => {
    if (!confirm('Delete this enquiry?')) return
    await authFetch(`/enquiries/${id}`, { method: 'DELETE' })
    load()
  }

  const pages = Math.ceil(total / LIMIT)

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-7">
        <h1 className="font-syne font-bold text-2xl text-white mb-1">Enquiries</h1>
        <p className="text-muted text-[0.82rem]">{total} total enquiries</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-xs">
          <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-dim" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { setSearch(searchInput); setPage(1) } }}
            placeholder="Search name, email, company…"
            className="w-full bg-surface border border-white/[0.08] rounded-lg pl-9 pr-4 py-2.5 text-[0.82rem]
              text-white placeholder:text-dim outline-none focus:border-accent/50 transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all','new','replied','closed'].map(s => (
            <button key={s} onClick={() => { setStatus(s); setPage(1) }}
              className={`font-mono text-[0.6rem] tracking-wide uppercase px-4 py-2.5 rounded-lg border transition-all duration-200
                ${status === s ? 'bg-accent/15 border-accent/40 text-accent' : 'bg-surface border-white/[0.08] text-muted hover:text-white'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-7 h-7 rounded-full border-2 border-accent border-t-transparent animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {['#','Name','Email','Company','Service','Date','Status',''].map(h => (
                    <th key={h} className="text-left px-5 py-3.5 font-mono text-[0.52rem] tracking-widest uppercase text-dim whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((eq) => (
                  <motion.tr key={eq.id}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group">
                    <td className="px-5 py-3.5 font-mono text-[0.62rem] text-dim">#{eq.id}</td>
                    <td className="px-5 py-3.5">
                      <Link to={`/enquiries/${eq.id}`}
                        className="text-[0.82rem] text-white hover:text-accent transition-colors no-underline font-medium">
                        {eq.first} {eq.last}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-[0.78rem] text-muted">{eq.email}</td>
                    <td className="px-5 py-3.5 text-[0.78rem] text-muted">{eq.company || '—'}</td>
                    <td className="px-5 py-3.5 text-[0.75rem] text-muted max-w-[160px] truncate">{eq.service || '—'}</td>
                    <td className="px-5 py-3.5 font-mono text-[0.62rem] text-dim whitespace-nowrap">{eq.created_at?.slice(0,10)}</td>
                    <td className="px-5 py-3.5">
                      <span className={`font-mono text-[0.55rem] tracking-wide uppercase px-2.5 py-1 rounded-md border ${STATUS_STYLES[eq.status] || STATUS_STYLES.new}`}>
                        {eq.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link to={`/enquiries/${eq.id}`}
                          className="text-muted hover:text-accent transition-colors no-underline">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>
                          </svg>
                        </Link>
                        <button onClick={() => deleteEnquiry(eq.id)}
                          className="text-muted hover:text-red transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                            <path d="M10 11v6M14 11v6M9 6V4h6v2"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
                {data.length === 0 &&
                  <tr><td colSpan={8} className="px-5 py-12 text-center text-muted text-[0.8rem]">No enquiries found</td></tr>}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between px-5 py-4 border-t border-white/[0.06]">
            <span className="font-mono text-[0.6rem] text-dim">
              Page {page} of {pages} · {total} results
            </span>
            <div className="flex gap-1.5">
              <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
                className="px-3 py-1.5 rounded bg-s2 text-muted text-[0.75rem] hover:text-white disabled:opacity-30 transition-colors">←</button>
              <button onClick={() => setPage(p => Math.min(pages, p+1))} disabled={page === pages}
                className="px-3 py-1.5 rounded bg-s2 text-muted text-[0.75rem] hover:text-white disabled:opacity-30 transition-colors">→</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
