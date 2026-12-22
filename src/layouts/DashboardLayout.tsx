import { NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../services/supabase'

const links = [['/dashboard', 'Overview'], ['/explore', 'Opportunities'], ['/applications', 'My Applications'], ['/resume', 'Resume Analyzer'], ['/roadmap', 'Career Roadmap'], ['/skills', 'Skill Gap'], ['/profile', 'My Profile']]

export default function DashboardLayout() {
  const { session, loading } = useAuth()
  const { pathname } = useLocation()
  if (loading) return <p className="p-8">Loading…</p>
  if (!session) return pathname.startsWith('/explore') ? <Outlet /> : <Navigate to="/login" replace />
  return (
    <div className="md:flex md:min-h-screen">
      <nav aria-label="Dashboard" className="flex flex-wrap gap-2 border-b border-white/10 bg-panel/60 p-4 md:w-56 md:shrink-0 md:flex-col md:border-r md:border-b-0">
        <p className="w-full text-xl font-bold text-white md:mb-4">EduBridge</p>
        {links.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-violet font-semibold text-ink' : 'hover:bg-white/10'}`}>{label}</NavLink>)}
        <button className="rounded-lg px-3 py-2 text-left text-sm text-slate-400" onClick={() => supabase?.auth.signOut()}>Sign out</button>
      </nav>
      <div className="min-w-0 flex-1"><Outlet /></div>
    </div>
  )
}
