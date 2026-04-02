import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const API = '/api'

export function AuthProvider({ children }) {
  const [admin, setAdmin]   = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('lp_token')
    if (token) {
      fetch(`${API}/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (data?.admin) setAdmin({ ...data.admin, token })
          else localStorage.removeItem('lp_token')
        })
        .catch(() => localStorage.removeItem('lp_token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const res  = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Login failed')
    localStorage.setItem('lp_token', data.token)
    setAdmin({ ...data.admin, token: data.token })
    return data
  }

  const logout = () => {
    localStorage.removeItem('lp_token')
    setAdmin(null)
  }

  const authFetch = async (url, opts = {}) => {
    const token = localStorage.getItem('lp_token')
    const res = await fetch(`${API}${url}`, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(opts.headers || {}),
      },
    })
    if (res.status === 401) { logout(); throw new Error('Session expired') }
    return res
  }

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, authFetch }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
