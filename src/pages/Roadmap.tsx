import { useState } from 'react'
import { careers } from '../data/careers'
import { useAuth } from '../contexts/AuthContext'

export default function Roadmap() {
  const key = `edubridge:roadmap:${useAuth().session?.user.id}`
  const [career, setCareer] = useState(Object.keys(careers)[0])
  const [done, setDone] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem(key) ?? '[]') } catch { return [] } })
  const [skills, project, link] = careers[career]
  const tasks = [...skills.map(s => `Learn ${s}`), `Project: ${project}`]
  const count = tasks.filter(t => done.includes(`${career}/${t}`)).length
  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter(x => x !== id) : [...done, id]
    setDone(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* kept for this visit */ }
  }
  return (
    <main className="mx-auto max-w-3xl px-5 py-8">
      <h1 className="text-2xl font-bold text-white">Career roadmap</h1>
      <select aria-label="Career" className="mt-4 rounded-lg border border-white/15 bg-panel px-3 py-2" value={career} onChange={e => setCareer(e.target.value)}>
        {Object.keys(careers).map(c => <option key={c}>{c}</option>)}
      </select>
      <p className="mt-4 text-sm">{count} of {tasks.length} completed</p>
      <progress className="w-full accent-violet" value={count} max={tasks.length} />
      <ol className="mt-4 space-y-3">
        {tasks.map((t, i) => <li key={t} className="rounded-2xl border border-white/10 bg-panel/70 p-4">
          <label className="flex items-center gap-3"><input type="checkbox" checked={done.includes(`${career}/${t}`)} onChange={() => toggle(`${career}/${t}`)} /><span><span className="text-sm text-cyan">{i === tasks.length - 1 ? 'Final stage' : i < 2 ? 'Foundation' : 'Core'}</span><br />{t}</span></label>
        </li>)}
      </ol>
      <a className="mt-5 inline-block text-cyan underline" href={link} target="_blank" rel="noreferrer">Open learning resource</a>
    </main>
  )
}
