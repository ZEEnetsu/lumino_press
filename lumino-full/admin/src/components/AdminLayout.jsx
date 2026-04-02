import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const NAV = [
  { to: '/',             label: 'Dashboard',   exact: true,
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
  { to: '/enquiries',    label: 'Enquiries',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> },
  { label: 'Content', divider: true },
  { to: '/content',      label: 'Hero & About',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> },
  { to: '/services',     label: 'Services',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg> },
  { to: '/portfolio',    label: 'Portfolio',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg> },
  { to: '/testimonials', label: 'Testimonials',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M3 21c3-7 9-10 13-13M5 5l2 2M19 5l-2 2"/><circle cx="12" cy="12" r="3"/></svg> },
  { to: '/process',      label: 'Process Steps',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg> },
  { label: 'Account', divider: true },
  { to: '/settings',     label: 'Settings',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg> },
]

function SidebarLink({ item }) {
  if (item.divider) return (
    <div className="px-4 pt-5 pb-1">
      <span className="font-mono text-[0.5rem] tracking-[0.2em] uppercase text-dim">{item.label}</span>
    </div>
  )
  return (
    <NavLink
      to={item.to}
      end={item.exact}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-[0.82rem] font-medium
         transition-all duration-200 group
         ${isActive
           ? 'bg-accent/12 text-accent border border-accent/20'
           : 'text-muted hover:text-white hover:bg-white/[0.04] border border-transparent'}`
      }
    >
      {item.icon}
      {item.label}
    </NavLink>
  )
}

export default function AdminLayout() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/login') }

  const Sidebar = ({ mobile = false }) => (
    <aside className={`
      ${mobile ? 'w-full' : 'w-60 hidden md:flex'}
      flex-col bg-bg2 border-r border-white/[0.07] h-screen sticky top-0 overflow-y-auto flex-shrink-0
    `}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/[0.07]">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow flex-shrink-0" />
        <span className="font-syne font-bold text-[0.95rem] tracking-[0.1em] text-white">
          LUMINO <span className="text-muted font-normal text-[0.7em]">ADMIN</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3">
        {NAV.map((item, i) => <SidebarLink key={i} item={item} />)}
      </nav>

      {/* User */}
      <div className="border-t border-white/[0.07] p-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-grad-btn flex items-center justify-center
          text-white text-xs font-bold flex-shrink-0">
          {admin?.name?.[0] || 'A'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[0.75rem] font-medium text-white truncate">{admin?.name}</p>
          <p className="text-[0.65rem] text-muted truncate">{admin?.email}</p>
        </div>
        <button onClick={handleLogout} title="Logout"
          className="text-muted hover:text-red transition-colors duration-200 flex-shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
          </svg>
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex h-screen overflow-hidden bg-bg">
      <Sidebar />

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              className="fixed inset-0 bg-bg/80 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)} />
            <motion.div initial={{ x:-240 }} animate={{ x:0 }} exit={{ x:-240 }}
              transition={{ type:'spring', damping:28, stiffness:280 }}
              className="fixed left-0 top-0 bottom-0 w-60 z-50 flex md:hidden flex-col">
              <Sidebar mobile />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between h-14 px-5 border-b border-white/[0.07]
          bg-bg2/60 backdrop-blur-sm flex-shrink-0">
          <button className="md:hidden text-muted hover:text-white" onClick={() => setSidebarOpen(true)}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 12h18M3 6h18M3 18h18"/>
            </svg>
          </button>
          <div className="hidden md:flex items-center gap-2">
            <span className="font-mono text-[0.58rem] tracking-widest text-dim uppercase">
              Lumino Press
            </span>
            <span className="text-dim">/</span>
            <span className="font-mono text-[0.58rem] tracking-widest text-muted uppercase">
              Admin Panel
            </span>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <a href="http://localhost:5173" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[0.72rem] text-muted hover:text-accent
                transition-colors duration-200 no-underline">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
              </svg>
              View Site
            </a>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-bg">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="min-h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}
