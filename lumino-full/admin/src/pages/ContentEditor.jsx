import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const SECTIONS = [
  {
    title: 'Hero Section',
    fields: [
      { key: 'hero.eyebrow', label: 'Eyebrow Text', type: 'text' },
      { key: 'hero.title',   label: 'Main Title',   type: 'text' },
      { key: 'hero.body',    label: 'Body Text',    type: 'textarea' },
      { key: 'hero.stat1.num',   label: 'Stat 1 Number', type: 'text', half: true },
      { key: 'hero.stat1.label', label: 'Stat 1 Label',  type: 'text', half: true },
      { key: 'hero.stat2.num',   label: 'Stat 2 Number', type: 'text', half: true },
      { key: 'hero.stat2.label', label: 'Stat 2 Label',  type: 'text', half: true },
      { key: 'hero.stat3.num',   label: 'Stat 3 Number', type: 'text', half: true },
      { key: 'hero.stat3.label', label: 'Stat 3 Label',  type: 'text', half: true },
    ],
  },
  {
    title: 'About Section',
    fields: [
      { key: 'about.title', label: 'Section Title', type: 'text' },
      { key: 'about.body1', label: 'Body Paragraph 1', type: 'textarea' },
      { key: 'about.body2', label: 'Body Paragraph 2', type: 'textarea' },
      { key: 'about.stat1',  label: 'Stat 1 Value',  type: 'text', half: true },
      { key: 'about.stat1l', label: 'Stat 1 Label',  type: 'text', half: true },
      { key: 'about.stat2',  label: 'Stat 2 Value',  type: 'text', half: true },
      { key: 'about.stat2l', label: 'Stat 2 Label',  type: 'text', half: true },
      { key: 'about.stat3',  label: 'Stat 3 Value',  type: 'text', half: true },
      { key: 'about.stat3l', label: 'Stat 3 Label',  type: 'text', half: true },
      { key: 'about.stat4',  label: 'Stat 4 Value',  type: 'text', half: true },
      { key: 'about.stat4l', label: 'Stat 4 Label',  type: 'text', half: true },
    ],
  },
  {
    title: 'Contact Details',
    fields: [
      { key: 'contact.studio', label: 'Studio Address', type: 'textarea' },
      { key: 'contact.phone',  label: 'Phone Number',  type: 'text' },
      { key: 'contact.email',  label: 'Email Address', type: 'text' },
      { key: 'contact.hours',  label: 'Opening Hours', type: 'textarea' },
    ],
  },
  {
    title: 'Footer',
    fields: [
      { key: 'footer.tagline', label: 'Footer Tagline', type: 'textarea' },
    ],
  },
]

const inputCls = `w-full bg-bg border border-white/[0.09] rounded-lg px-4 py-3 text-[0.82rem]
  text-white placeholder:text-dim outline-none transition-colors duration-200 focus:border-accent/50`

export default function ContentEditor() {
  const { authFetch } = useAuth()
  const [values, setValues]   = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [toast, setToast]     = useState('')

  useEffect(() => {
    authFetch('/content').then(r => r.json()).then(d => { setValues(d); setLoading(false) })
  }, [])

  const set = (key, val) => setValues(v => ({ ...v, [key]: val }))

  const save = async (sectionFields) => {
    setSaving(true)
    const payload = {}
    for (const f of sectionFields) payload[f.key] = values[f.key] || ''
    await authFetch('/content', { method: 'PUT', body: JSON.stringify(payload) })
    setSaving(false)
    setToast('Saved successfully'); setTimeout(() => setToast(''), 2500)
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-7 h-7 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  )

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto">
      {toast && (
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="fixed top-5 right-5 z-50 bg-teal/20 border border-teal/30 text-teal text-[0.78rem] px-4 py-2.5 rounded-lg font-mono">
          ✓ {toast}
        </motion.div>
      )}

      <div className="mb-7">
        <h1 className="font-syne font-bold text-2xl text-white mb-1">Hero & About Content</h1>
        <p className="text-muted text-[0.82rem]">Edit the text shown on the public website.</p>
      </div>

      <div className="flex flex-col gap-6">
        {SECTIONS.map((sec, si) => (
          <motion.div key={sec.title}
            initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
            transition={{ delay: si * 0.07 }}
            className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
              <h2 className="font-syne font-semibold text-white text-sm">{sec.title}</h2>
              <button onClick={() => save(sec.fields)} disabled={saving}
                className="flex items-center gap-1.5 bg-grad-btn text-white text-[0.72rem] font-medium
                  px-4 py-2 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
                {saving ? <span className="w-3 h-3 border border-white/40 border-t-white rounded-full animate-spin" /> : null}
                Save Section
              </button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {sec.fields.map(f => (
                <div key={f.key} className={f.half ? '' : 'col-span-2'}>
                  <label className="font-mono text-[0.55rem] tracking-[0.2em] uppercase text-dim block mb-1.5">
                    {f.label}
                  </label>
                  {f.type === 'textarea'
                    ? <textarea value={values[f.key] || ''} onChange={e => set(f.key, e.target.value)}
                        rows={3} className={`${inputCls} resize-none`} />
                    : <input type="text" value={values[f.key] || ''} onChange={e => set(f.key, e.target.value)}
                        className={inputCls} />
                  }
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
