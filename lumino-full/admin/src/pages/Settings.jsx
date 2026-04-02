import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const inputCls = `w-full bg-bg border border-white/[0.09] rounded-lg px-4 py-3 text-[0.82rem]
  text-white placeholder:text-dim outline-none transition-colors duration-200 focus:border-accent/50`

export default function Settings() {
  const { admin, authFetch } = useAuth()
  const [form, setForm]   = useState({ currentPassword:'', newPassword:'', confirm:'' })
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const changePassword = async (e) => {
    e.preventDefault()
    setError('')
    if (form.newPassword !== form.confirm) return setError('New passwords do not match')
    if (form.newPassword.length < 6)       return setError('Password must be at least 6 characters')
    setSaving(true)
    try {
      const res  = await authFetch('/auth/password', { method:'PUT', body: JSON.stringify({ currentPassword: form.currentPassword, newPassword: form.newPassword }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setForm({ currentPassword:'', newPassword:'', confirm:'' })
      setToast('Password updated successfully'); setTimeout(() => setToast(''), 3000)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto">
      {toast && (
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="fixed top-5 right-5 z-50 bg-teal/20 border border-teal/30 text-teal text-[0.78rem] px-4 py-2.5 rounded-lg font-mono">
          ✓ {toast}
        </motion.div>
      )}

      <div className="mb-8">
        <h1 className="font-syne font-bold text-2xl text-white mb-1">Settings</h1>
        <p className="text-muted text-[0.82rem]">Manage your account.</p>
      </div>

      {/* Profile card */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
        className="bg-surface border border-white/[0.07] rounded-xl p-6 mb-5">
        <h2 className="font-syne font-semibold text-white text-sm mb-4">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-grad-btn flex items-center justify-center
            text-white text-xl font-bold shadow-glow flex-shrink-0">
            {admin?.name?.[0] || 'A'}
          </div>
          <div>
            <p className="text-white font-medium">{admin?.name}</p>
            <p className="text-muted text-[0.8rem]">{admin?.email}</p>
            <span className="font-mono text-[0.55rem] tracking-widest uppercase text-accent mt-1 inline-block">Administrator</span>
          </div>
        </div>
      </motion.div>

      {/* Change password */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
        transition={{ delay:0.08 }}
        className="bg-surface border border-white/[0.07] rounded-xl p-6">
        <h2 className="font-syne font-semibold text-white text-sm mb-5">Change Password</h2>

        {error && (
          <div className="flex items-center gap-2 bg-red/10 border border-red/20 rounded-lg px-3 py-2.5 mb-4">
            <span className="text-red text-[0.78rem]">{error}</span>
          </div>
        )}

        <form onSubmit={changePassword} className="flex flex-col gap-4">
          {[
            { k: 'currentPassword', label: 'Current Password', ph: '••••••••' },
            { k: 'newPassword',     label: 'New Password',     ph: 'Min. 6 characters' },
            { k: 'confirm',         label: 'Confirm New Password', ph: 'Repeat new password' },
          ].map(({ k, label, ph }) => (
            <div key={k}>
              <label className="font-mono text-[0.55rem] tracking-[0.2em] uppercase text-dim block mb-1.5">{label}</label>
              <input type="password" value={form[k]} onChange={e => set(k, e.target.value)}
                placeholder={ph} className={inputCls} required />
            </div>
          ))}
          <motion.button type="submit" disabled={saving}
            whileHover={{ y:-1 }} whileTap={{ scale:0.98 }}
            className="mt-2 w-full bg-grad-btn text-white font-medium text-sm py-3 rounded-lg
              shadow-glow hover:opacity-90 transition-opacity disabled:opacity-50">
            {saving ? 'Updating…' : 'Update Password'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}
