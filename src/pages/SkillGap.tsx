import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import { careers } from '../data/careers'
import { supabase } from '../services/supabase'
import { useAuth } from '../contexts/AuthContext'
import { split } from '../utils/match'

const card = 'mt-4 rounded-2xl border border-white/10 bg-panel/70 p-5'

export default function SkillGap() {
  const id = useAuth().session?.user.id
  const [skills, setSkills] = useState<string>()
  const [failed, setFailed] = useState(false)
  const [career, setCareer] = useState(Object.keys(careers)[0])
  useEffect(() => {
    if (!supabase || !id) return
    supabase.from('student_profiles').select('technical_skills, preferred_role').eq('id', id).maybeSingle().then(({ data, error }) => {
      setFailed(Boolean(error)); setSkills(data?.technical_skills ?? '')
      const role = Object.keys(careers).find(c => c.toLowerCase() === data?.preferred_role?.trim().toLowerCase())
      if (role) setCareer(role)
    })
  }, [id])
  const { have, missing } = split(skills ?? '', careers[career][0])
  const percent = Math.round(100 * have.length / careers[career][0].length)
  return (
    <main className="mx-auto max-w-3xl px-5 py-8">
      <h1 className="text-2xl font-bold text-white">Skill gap analysis</h1>
      <select aria-label="Career" className="mt-4 rounded-lg border border-white/15 bg-panel px-3 py-2" value={career} onChange={e => setCareer(e.target.value)}>
        {Object.keys(careers).map(c => <option key={c}>{c}</option>)}
      </select>
      {failed ? <p className={card}>Couldn’t load your skills. Refresh to retry.</p> : skills === undefined ? <p className={card}>Loading…</p> : <>
        <section className={`${card} text-center`}>
          <div className="h-52" aria-hidden="true"><ResponsiveContainer><PieChart><Pie data={[{ v: have.length }, { v: missing.length }]} dataKey="v" innerRadius={60} outerRadius={85} stroke="none"><Cell fill="#22d3ee" /><Cell fill="#334155" /></Pie></PieChart></ResponsiveContainer></div>
          <p className="text-2xl font-bold text-white">{percent}% covered</p>
          <p className="text-sm text-slate-400">{have.length} of {have.length + missing.length} listed skills, matched by name</p>
        </section>
        <section className={card}><h2 className="font-semibold">You have</h2><p className="mt-2 text-cyan">{have.join(', ') || 'None matched yet'}</p></section>
        <section className={card}><h2 className="font-semibold">To learn</h2>
          {missing.length === 0 && <p className="mt-2">You’ve covered every listed skill.</p>}
          <ul className="mt-2 space-y-1">{missing.map(s => <li key={s}>Study {s} and build one small exercise with it</li>)}</ul>
          <p className="mt-4 flex gap-5 text-sm text-cyan"><Link to="/roadmap">Open roadmap</Link><a href={careers[career][2]} target="_blank" rel="noreferrer">Learning resource</a><Link to="/profile">Update skills</Link></p>
        </section>
      </>}
    </main>
  )
}
