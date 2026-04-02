import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [show, setShow]         = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      await login(email, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4 relative overflow-hidden">
      {/* BG grid */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,142,247,0.08) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-60 h-60 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(123,92,240,0.06) 0%, transparent 70%)' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }}
        className="relative w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse-glow" />
            <span className="font-syne font-bold text-xl tracking-[0.15em] text-white">LUMINO</span>
          </div>
          <p className="font-mono text-[0.6rem] tracking-[0.25em] uppercase text-muted">Admin Portal</p>
        </div>

        {/* Card */}
        <div className="bg-surface border border-white/[0.08] rounded-2xl p-8">
          <h1 className="font-syne font-bold text-xl text-white mb-1">Welcome back</h1>
          <p className="text-muted text-[0.8rem] mb-7">Sign in to manage your content.</p>

          {error && (
            <div className="flex items-center gap-2 bg-red/10 border border-red/20 rounded-lg px-3 py-2.5 mb-5">
              <svg className="w-4 h-4 text-red flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span className="text-red text-[0.78rem]">{error}</span>
            </div>
          )}

          <form onSubmit={submit} className="flex flex-col gap-5">
            <div>
              <label className="font-mono text-[0.58rem] tracking-[0.2em] uppercase text-muted block mb-2">
                Email
              </label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)} required
                placeholder="admin@luminopress.ae"
                className="w-full bg-bg border border-white/[0.1] rounded-lg px-4 py-3 text-[0.85rem]
                  text-white placeholder:text-dim outline-none transition-colors duration-200
                  focus:border-accent/60"
              />
            </div>
            <div>
              <label className="font-mono text-[0.58rem] tracking-[0.2em] uppercase text-muted block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={show ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)} required placeholder="••••••••"
                  className="w-full bg-bg border border-white/[0.1] rounded-lg px-4 py-3 pr-11 text-[0.85rem]
                    text-white placeholder:text-dim outline-none transition-colors duration-200 focus:border-accent/60"
                />
                <button type="button" onClick={() => setShow(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dim hover:text-muted transition-colors">
                  {show
                    ? <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/></svg>
                    : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <motion.button
              type="submit" disabled={loading}
              whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}
              className="w-full bg-grad-btn text-white font-medium text-[0.85rem] py-3 rounded-lg
                shadow-glow transition-all duration-200 hover:opacity-90 disabled:opacity-60 mt-1"
            >
              {loading
                ? <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in…
                  </span>
                : 'Sign In →'
              }
            </motion.button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/[0.06] text-center">
            <p className="text-[0.68rem] text-dim">
              Default: <span className="text-muted font-mono">admin@luminopress.ae</span>
              {' / '}<span className="text-muted font-mono">Lumino@2025</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
