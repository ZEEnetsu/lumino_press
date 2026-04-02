import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const ICONS  = ['packaging','signage','cards','large']
const COLORS = ['#4F8EF7','#7B5CF0','#3ECFA0','#F07B3F']

const empty = { name:'', desc:'', tags:'', icon:'packaging', color:'#4F8EF7', sort_order:99 }

const inputCls = `w-full bg-bg border border-white/[0.09] rounded-lg px-4 py-3 text-[0.82rem]
  text-white placeholder:text-dim outline-none transition-colors duration-200 focus:border-accent/50`

function Modal({ item, onSave, onClose }) {
  const [form, setForm] = useState({ ...empty, ...item })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
        className="absolute inset-0 bg-bg/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ opacity:0, scale:0.96, y:10 }} animate={{ opacity:1, scale:1, y:0 }}
        exit={{ opacity:0, scale:0.96 }}
        className="relative bg-surface border border-white/[0.1] rounded-2xl p-6 w-full max-w-lg z-10 shadow-card">
        <h3 className="font-syne font-bold text-lg text-white mb-5">{item?.id ? 'Edit' : 'Add'} Service</h3>
        <div className="flex flex-col gap-4">
          <div><label className="field-label">Name</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className={inputCls} placeholder="Service name" /></div>
          <div><label className="field-label">Description</label>
            <textarea value={form.desc} onChange={e => set('desc', e.target.value)} rows={3} className={`${inputCls} resize-none`} placeholder="Short description…" /></div>
          <div><label className="field-label">Tags (comma separated)</label>
            <input value={form.tags} onChange={e => set('tags', e.target.value)} className={inputCls} placeholder="Tag 1, Tag 2, Tag 3" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="field-label">Icon</label>
              <select value={form.icon} onChange={e => set('icon', e.target.value)} className={`${inputCls} bg-bg`}>
                {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
              </select></div>
            <div><label className="field-label">Accent Color</label>
              <div className="flex gap-2 flex-wrap mt-2">
                {COLORS.map(c => (
                  <button key={c} type="button" onClick={() => set('color', c)}
                    className="w-7 h-7 rounded-full border-2 transition-all duration-200"
                    style={{ background: c, borderColor: form.color === c ? '#fff' : 'transparent' }} />
                ))}
                <input type="color" value={form.color} onChange={e => set('color', e.target.value)}
                  className="w-7 h-7 rounded-full border border-white/20 bg-transparent cursor-pointer" />
              </div>
            </div>
          </div>
          <div><label className="field-label">Sort Order</label>
            <input type="number" value={form.sort_order} onChange={e => set('sort_order', +e.target.value)} className={inputCls} /></div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={() => onSave(form)}
            className="flex-1 bg-grad-btn text-white font-medium text-sm py-3 rounded-lg hover:opacity-90 transition-opacity">
            {item?.id ? 'Save Changes' : 'Add Service'}
          </button>
          <button onClick={onClose} className="px-5 py-3 rounded-lg bg-s2 text-muted hover:text-white text-sm transition-colors">
            Cancel
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default function ServicesEditor() {
  const { authFetch } = useAuth()
  const [items, setItems] = useState([])
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')

  const load = () => authFetch('/content/services').then(r => r.json()).then(setItems)
  useEffect(() => { load() }, [])

  const save = async (form) => {
    const tags = typeof form.tags === 'string' ? form.tags.split(',').map(t => t.trim()) : form.tags
    const payload = { ...form, tags }
    if (form.id) await authFetch(`/content/services/${form.id}`, { method: 'PUT', body: JSON.stringify(payload) })
    else          await authFetch('/content/services', { method: 'POST', body: JSON.stringify(payload) })
    setModal(null); load(); showToast('Saved')
  }

  const del = async (id) => {
    if (!confirm('Delete this service?')) return
    await authFetch(`/content/services/${id}`, { method: 'DELETE' })
    load(); showToast('Deleted')
  }

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500) }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {toast && (
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="fixed top-5 right-5 z-50 bg-teal/20 border border-teal/30 text-teal text-[0.78rem] px-4 py-2.5 rounded-lg font-mono">
          ✓ {toast}
        </motion.div>
      )}
      <AnimatePresence>{modal !== null && <Modal item={modal} onSave={save} onClose={() => setModal(null)} />}</AnimatePresence>

      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="font-syne font-bold text-2xl text-white mb-1">Services</h1>
          <p className="text-muted text-[0.82rem]">{items.length} services</p>
        </div>
        <button onClick={() => setModal(empty)}
          className="flex items-center gap-2 bg-grad-btn text-white text-sm font-medium px-5 py-2.5 rounded-lg shadow-glow hover:opacity-90 transition-opacity">
          + Add Service
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-surface border border-white/[0.07] rounded-xl p-5 flex items-start gap-4
              hover:border-white/[0.12] transition-colors">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: `${item.color}18`, border: `1px solid ${item.color}30` }}>
              <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-syne font-semibold text-white text-sm mb-1">{item.name}</h3>
              <p className="text-muted text-[0.75rem] line-clamp-2 mb-2">{item.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {item.tags?.map(t => (
                  <span key={t} className="font-mono text-[0.55rem] tracking-wide text-dim border border-white/[0.07] px-2 py-0.5 rounded">{t}</span>
                ))}
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => setModal(item)}
                className="text-muted hover:text-accent transition-colors p-1.5 rounded hover:bg-accent/10">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button onClick={() => del(item.id)}
                className="text-muted hover:text-red transition-colors p-1.5 rounded hover:bg-red/10">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
