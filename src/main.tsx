import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './pages/NotFound'
import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import Explore from './pages/Explore'
import Auth from './pages/Auth'
import Profile from './pages/Profile'
import { AuthProvider } from './contexts/AuthContext'
import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'
import DashboardLayout from './layouts/DashboardLayout'
const Roadmap = lazy(() => import('./pages/Roadmap'))
const Resume = lazy(() => import('./pages/Resume'))
const SkillGap = lazy(() => import('./pages/SkillGap'))
const Admin = lazy(() => import('./pages/Admin'))
import { loadOpportunities } from './services/opportunities'
import './index.css'

loadOpportunities().then(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
      <ErrorBoundary><Suspense fallback={<p className="p-8">Loading…</p>}><Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/skills" element={<SkillGap />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/explore/:id?" element={<Explore />} />
        </Route>
        <Route path="/login" element={<Auth key="login" mode="login" />} />
        <Route path="/register" element={<Auth key="register" mode="register" />} />
        <Route path="/forgot-password" element={<Auth key="forgot" mode="forgot" />} />
        <Route path="/reset-password" element={<Auth key="reset" mode="reset" />} />
        
        <Route path="/" element={<Landing />} />
        <Route path="*" element={<NotFound />} />
      </Routes></Suspense></ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
))
