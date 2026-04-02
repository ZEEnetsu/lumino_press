import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage    from './pages/LoginPage'
import AdminLayout  from './components/AdminLayout'
import Dashboard    from './pages/Dashboard'
import Enquiries    from './pages/Enquiries'
import EnquiryDetail from './pages/EnquiryDetail'
import ContentEditor from './pages/ContentEditor'
import ServicesEditor from './pages/ServicesEditor'
import PortfolioEditor from './pages/PortfolioEditor'
import TestimonialsEditor from './pages/TestimonialsEditor'
import ProcessEditor from './pages/ProcessEditor'
import Settings     from './pages/Settings'

function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  )
  if (!admin) return <Navigate to="/login" replace />
  return children
}

function AppRoutes() {
  const { admin } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={admin ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route path="/" element={
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      }>
        <Route index                  element={<Dashboard />} />
        <Route path="enquiries"       element={<Enquiries />} />
        <Route path="enquiries/:id"   element={<EnquiryDetail />} />
        <Route path="content"         element={<ContentEditor />} />
        <Route path="services"        element={<ServicesEditor />} />
        <Route path="portfolio"       element={<PortfolioEditor />} />
        <Route path="testimonials"    element={<TestimonialsEditor />} />
        <Route path="process"         element={<ProcessEditor />} />
        <Route path="settings"        element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return <AuthProvider><AppRoutes /></AuthProvider>
}
