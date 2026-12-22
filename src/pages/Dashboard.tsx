import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../services/supabase'
import { useAuth } from '../contexts/AuthContext'
import { useSaved } from '../hooks/useSaved'
import { useApplications } from '../hooks/useApplications'
import Insights from '../components/Insights'
import { recommend } from '../utils/match'
import { opportunities } from '../data/opportunities'
import type { Opportunity } from '../types/opportunity'

const card = 'rounded-2xl border border-white/10 bg-panel/70 p-5'
const keys = ['full_name', 'college', 'degree', 'department', 'academic_year', 'technical_skills', 'career_interests', 'preferred_role']

function List({ title, items, empty }: { title: string; items: Opportunity[]; empty: string }) {
  return (
    <section className={card}>
      <h2 className="font-semibold text-white">{title}</h2>
      {items.length === 0 && <p className="mt-3 text-sm text-slate-400">{empty}</p>}
      <ul className="mt-3 space-y-2 text-sm">
        {items.map(o => <li key={o.id}><Link className="text-cyan" to={`/explore/${o.id}`}>{o.title}</Link> <span className="text-slate-400">due {new Date(o.deadline + 'T00:00').toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span></li>)}
      </ul>
    </section>
  )
}

export default function Dashboard() {
  const { session } = useAuth()
  const { saved } = useSaved()
  const apps = useApplications()
  const [profile, setProfile] = useState<Record<string, string> | null>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!supabase || !session) return
    supabase.from('student_profiles').select('*').eq('id', session.user.id).maybeSingle()
      .then(({ data, error }) => { setFailed(Boolean(error)); setProfile(data) })
  }, [session?.user.id])

  const done = profile ? Math.round(keys.filter(k => profile[k]?.trim()).length / keys.length * 100) : 0
  const today = new Date().toLocaleDateString('en-CA')
  const upcoming = opportunities.filter(o => o.deadline >= today).sort((a, b) => a.deadline.localeCompare(b.deadline))

  return (
    <main className="mx-auto max-w-4xl px-5 py-8">
      <h1 className="text-2xl font-bold text-white">Welcome{profile?.full_name ? `, ${profile.full_name}` : ''}</h1>
      <p className="mt-1 text-sm text-slate-400">Listings marked Sample are demonstration data.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className={card}>
          <h2 className="font-semibold text-white">Profile completion</h2>
          {failed ? <p className="mt-3 text-sm">Couldn’t load your profile. Refresh to retry.</p>
            : profile === undefined ? <p className="mt-3 text-sm">Loading…</p>
            : <><p className="mt-3 text-3xl font-bold text-white">{done}%</p><progress className="w-full accent-violet" max={100} value={done} aria-label="Profile completion" /><Link className="text-sm text-cyan" to="/profile">Edit profile</Link></>}
        </section>
        <section className={card}>
          <h2 className="font-semibold text-white">Applications</h2>
          <p className="mt-3 text-3xl font-bold text-white">{apps.loading || apps.error ? '–' : apps.items.length}</p>
          <p className="text-sm text-slate-400">{apps.error || 'being tracked'}</p>
          <Link className="text-sm text-cyan" to="/applications">Manage applications</Link>
        </section>
        {profile && <Insights profile={profile} saved={saved} />}
        <section className={`${card} md:col-span-2`}>
          <h2 className="font-semibold text-white">Recommended for you</h2>
          {profile && recommend(profile, saved).length > 0
            ? <ul className="mt-3 space-y-3">{recommend(profile, saved).slice(0, 3).map(r => <li key={r.o.id}><Link className="text-cyan" to={`/explore/${r.o.id}`}>{r.o.title}</Link> <strong>{r.score}% match</strong><p className="text-sm text-slate-400">{r.why}. Check eligibility: {r.o.eligibility}</p></li>)}</ul>
            : <p className="mt-3 text-sm text-slate-400">Add skills and career interests to your <Link className="text-cyan" to="/profile">profile</Link> to get matches.</p>}
          <p className="mt-3 text-xs text-slate-500">Score: skills 60, career interest 30, saved category 10, adjusted when one doesn’t apply.</p>
        </section>
        <List title="Upcoming deadlines" items={upcoming.slice(0, 3)} empty="No upcoming deadlines." />
        <List title="Saved opportunities" items={opportunities.filter(o => saved.includes(o.id))} empty="Save an opportunity to see it here." />
      </div>
    </main>
  )
}
