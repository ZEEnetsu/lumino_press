import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal'
import SectionLabel from './SectionLabel'

const SERVICES = [
  'Packaging & Labels',
  'Signage & Banners',
  'Business Cards & Stationery',
  'Large Format Printing',
  'Multiple Services',
]

const details = [
  { label: 'Studio',  value: 'Unit 14, Al Quoz Industrial Area 3\nDubai, United Arab Emirates' },
  { label: 'Phone',   value: '+971 4 XXX XXXX' },
  { label: 'Email',   value: 'hello@luminopress.ae' },
  { label: 'Hours',   value: 'Sun – Thu: 8:00 – 18:00\nSat: 9:00 – 14:00' },
]

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-mono text-[0.58rem] tracking-[0.2em] uppercase text-muted">{label}</label>
      {children}
    </div>
  )
}

const inputBase = `bg-transparent border-b border-white/[0.12] py-3 text-[0.85rem] text-white
  placeholder:text-dim font-light outline-none transition-colors duration-200
  focus:border-accent w-full`

const EMPTY = { first: '', last: '', email: '', company: '', service: '', brief: '' }

export default function ContactSection() {
  const [form, setForm]       = useState(EMPTY)
  const [status, setStatus]   = useState('idle') // idle | loading | success | error
  const [errMsg, setErrMsg]   = useState('')

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.email) return

    setStatus('loading')
    setErrMsg('')

    try {
      const res = await fetch('/api/enquiries', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Submission failed')
      }

      setStatus('success')
      setForm(EMPTY)
      // Reset back to idle after 4s
      setTimeout(() => setStatus('idle'), 4000)

    } catch (err) {
      setErrMsg(err.message || 'Something went wrong. Please try again.')
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="relative bg-bg py-24 md:py-36 px-6 md:px-12 lg:px-20">
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">

        {/* Left */}
        <div>
          <SectionReveal>
            <SectionLabel num="06">Get in Touch</SectionLabel>
            <h2 className="font-syne font-bold text-[clamp(2rem,3.5vw,2.9rem)] text-white
              leading-tight tracking-tight mb-5">
              Start Your <span className="text-gradient">Project</span>
            </h2>
            <p className="text-muted text-[0.85rem] leading-relaxed font-light mb-10 max-w-sm">
              Whether it's a single business card or a city-wide campaign — every conversation begins the same way: with curiosity and craft.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="flex flex-col gap-6">
              {details.map(({ label, value }) => (
                <div key={label} className="flex gap-5 items-start">
                  <span className="font-mono text-[0.58rem] tracking-widest uppercase text-accent min-w-[68px] pt-0.5">
                    {label}
                  </span>
                  <span className="text-[0.82rem] text-white/75 leading-relaxed whitespace-pre-line font-light">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>

        {/* Right: form */}
        <SectionReveal delay={0.15}>
          <form onSubmit={submit} className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <Field label="First Name">
                <input name="first" value={form.first} onChange={change}
                  placeholder="Ahmed" className={inputBase} />
              </Field>
              <Field label="Last Name">
                <input name="last" value={form.last} onChange={change}
                  placeholder="Al Rashid" className={inputBase} />
              </Field>
            </div>

            <Field label="Email Address *">
              <input name="email" type="email" value={form.email} onChange={change}
                required placeholder="ahmed@company.ae" className={inputBase} />
            </Field>

            <Field label="Company">
              <input name="company" value={form.company} onChange={change}
                placeholder="Your Company Name" className={inputBase} />
            </Field>

            <Field label="Service Required">
              <select name="service" value={form.service} onChange={change}
                className={`${inputBase} bg-bg appearance-none`}>
                <option value="" className="bg-bg text-dim">Select a service…</option>
                {SERVICES.map(s => <option key={s} value={s} className="bg-bg">{s}</option>)}
              </select>
            </Field>

            <Field label="Project Brief">
              <textarea name="brief" value={form.brief} onChange={change} rows={4}
                placeholder="Tell us about your project, timeline, and quantity requirements…"
                className={`${inputBase} resize-none`} />
            </Field>

            {/* Error message */}
            {status === 'error' && (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20
                rounded-lg px-4 py-3 text-[0.78rem] text-red-400">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {errMsg}
              </div>
            )}

            <motion.button
              type="submit"
              disabled={status === 'loading'}
              data-hover
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className={`mt-2 w-full py-4 rounded-lg font-sans font-medium text-sm text-white
                transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed
                ${status === 'success'
                  ? 'bg-teal-500 shadow-[0_0_20px_rgba(62,207,160,0.3)]'
                  : 'bg-grad-btn shadow-glow hover:opacity-90'}`}
            >
              {status === 'loading' && (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending…
                </span>
              )}
              {status === 'success' && '✓ Enquiry Received — We\'ll be in touch!'}
              {status === 'idle'    && 'Send Enquiry →'}
              {status === 'error'   && 'Try Again →'}
            </motion.button>
          </form>
        </SectionReveal>
      </div>
    </section>
  )
}
