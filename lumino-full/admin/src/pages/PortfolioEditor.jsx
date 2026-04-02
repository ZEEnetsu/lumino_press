import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const CATS  = ['packaging','signage','stationery','large']
const SPANS = ['sm','lg']
const empty = { title:'', cat:'packaging', span:'sm', color:'#1A1D26', sort_order:99 }

const inputCls = `w-full bg-bg border border-white/[0.09] rounded-lg px-4 py-3 text-[0.82rem]
  text-white placeholder:text-dim outline-none transition-colors duration-200 focus:border-accent/50`

const CAT_LABELS = { packaging:'Packaging', signage:'Signage', stationery:'Stationery', large:'Large Format' }

function Modal({ item, onSave, onClose }) {
  const [form, setForm] = useState({ ...empty, ...item })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
        className="absolute inset-0 bg-bg/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ opacity:0, scale:0.96, y:10 }} animate={{ opacity:1, scale:1, y:0 }}
        className="relative bg-surface border border-white/[0.1] rounded-2xl p-6 w-full max-w-md z-10 shadow-card">
        <h3 className="font-syne font-bold text-lg text-white mb-5">{item?.id ? 'Edit' : 'Add'} Portfolio Item</h3>
        <div className="flex flex-col gap-4">
          <div><label className="field-label">Title</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} className={inputCls} placeholder="Project title" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="field-label">Category</label>
              <select value={form.cat} onChange={e => set('cat', e.target.value)} className={`${inputCls} bg-bg`}>
                {CATS.map(c => <option key={c} value={c}>{CAT_LABELS[c]}</option>)}
              </select></div>
            <div><label className="field-label">Size</label>
              <select value={form.span} onChange={e => set('span', e.target.value)} className={`${inputCls} bg-bg`}>
                <option value="sm">Small</option>
                <option value="lg">Large (Featured)</option>
              </select></div>
          </div>
          <div><label className="field-label">Background Color</label>
            <div className="flex gap-3 items-center mt-1">
              <input type="color" value={form.color} onChange={e => set('color', e.target.value)}
                className="w-10 h-10 rounded-lg border border-white/20 bg-transparent cursor-pointer p-0.5" />
              <input value={form.color} onChange={e => set('color', e.target.value)} className={inputCls} />
            </div></div>
          <div><label className="field-label">Sort Order</label>
            <input type="number" value={form.sort_order} onChange={e => set('sort_order', +e.target.value)} className={inputCls} /></div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={() => onSave(form)}
            className="flex-1 bg-grad-btn text-white font-medium text-sm py-3 rounded-lg hover:opacity-90 transition-opacity">
            {item?.id ? 'Save Changes' : 'Add Item'}
          </button>
          <button onClick={onClose} className="px-5 py-3 rounded-lg bg-s2 text-muted hover:text-white text-sm transition-colors">Cancel</button>
        </div>
      </motion.div>
    </div>
  )
}

export default function PortfolioEditor() {
  const { authFetch } = useAuth()
  const [items, setItems] = useState([])
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')

  const load = () => authFetch('/content/portfolio').then(r => r.json()).then(setItems)
  useEffect(() => { load() }, [])

  const save = async (form) => {
    if (form.id) await authFetch(`/content/portfolio/${form.id}`, { method:'PUT', body: JSON.stringify(form) })
    else          await authFetch('/content/portfolio', { method:'POST', body: JSON.stringify(form) })
    setModal(null); load(); showToast('Saved')
  }

  const del = async (id) => {
    if (!confirm('Delete?')) return
    await authFetch(`/content/portfolio/${id}`, { method:'DELETE' })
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
          <h1 className="font-syne font-bold text-2xl text-white mb-1">Portfolio</h1>
          <p className="text-muted text-[0.82rem]">{items.length} items</p>
        </div>
        <button onClick={() => setModal(empty)}
          className="flex items-center gap-2 bg-grad-btn text-white text-sm font-medium px-5 py-2.5 rounded-lg shadow-glow hover:opacity-90 transition-opacity">
          + Add Item
        </button>
      </div>

      <div className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {['Color','Title','Category','Size','Order',''].map(h => (
                <th key={h} className="text-left px-5 py-3.5 font-mono text-[0.52rem] tracking-widest uppercase text-dim">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <motion.tr key={item.id} initial={{ opacity:0 }} animate={{ opacity:1 }}
                transition={{ delay: i * 0.04 }}
                className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group">
                <td className="px-5 py-3.5">
                  <div className="w-7 h-7 rounded-md border border-white/10" style={{ background: item.color }} />
                </td>
                <td className="px-5 py-3.5 text-[0.82rem] text-white font-medium">{item.title}</td>
                <td className="px-5 py-3.5">
                  <span className="font-mono text-[0.6rem] tracking-wide text-muted border border-white/[0.08] px-2.5 py-1 rounded-md">
                    {CAT_LABELS[item.cat] || item.cat}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-mono text-[0.65rem] text-dim">{item.span === 'lg' ? 'Featured' : 'Normal'}</td>
                <td className="px-5 py-3.5 font-mono text-[0.65rem] text-dim">{item.sort_order}</td>
                <td className="px-5 py-3.5">
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setModal(item)} className="text-muted hover:text-accent transition-colors p-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button onClick={() => del(item.id)} className="text-muted hover:text-red transition-colors p-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
