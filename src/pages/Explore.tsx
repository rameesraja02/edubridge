import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { opportunities } from '../data/opportunities'
import { categories } from '../types/opportunity'
import { useSaved } from '../hooks/useSaved'

const field = 'rounded-lg border border-white/15 bg-panel px-3 py-2 text-sm'
const card = 'rounded-2xl border border-white/10 bg-panel/70 p-5'
const date = (d: string) => new Date(d + 'T00:00').toLocaleDateString('en-IN', { dateStyle: 'medium' })

export default function Explore() {
  const { id } = useParams()
  const { saved, toggle } = useSaved()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [place, setPlace] = useState('')
  const [order, setOrder] = useState('soon')
  const [onlySaved, setOnlySaved] = useState(false)

  const list = opportunities
    .filter(o => (id ? o.id === id : (!cat || o.category === cat) && (!place || o.location === place) &&
      (!onlySaved || saved.includes(o.id)) && `${o.title} ${o.org} ${o.description}`.toLowerCase().includes(q.trim().toLowerCase())))
    .sort((a, b) => (order === 'soon' ? 1 : -1) * a.deadline.localeCompare(b.deadline))

  return (
    <main className="mx-auto max-w-5xl px-5 py-8">
      <Link to={id ? '/explore' : '/'} className="text-sm text-cyan">{id ? 'Back to all opportunities' : 'Back to home'}</Link>
      <h1 className="mt-4 text-3xl font-bold text-white">{id ? 'Opportunity details' : 'Explore opportunities'}</h1>
      <p className="mt-1 text-sm text-slate-400">Listings marked Sample are not live openings. Verify others with the organiser.</p>

      {!id && <div className="mt-6 flex flex-wrap gap-3">
        <input className={`${field} min-w-0 flex-1`} aria-label="Search" placeholder="Search opportunities" value={q} onChange={e => setQ(e.target.value)} />
        <select className={field} aria-label="Category" value={cat} onChange={e => setCat(e.target.value)}>
          <option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className={field} aria-label="Location" value={place} onChange={e => setPlace(e.target.value)}>
          <option value="">All locations</option>{[...new Set(opportunities.map(o => o.location))].map(l => <option key={l}>{l}</option>)}
        </select>
        <select className={field} aria-label="Sort" value={order} onChange={e => setOrder(e.target.value)}>
          <option value="soon">Deadline: soonest</option><option value="late">Deadline: latest</option>
        </select>
        <button className={field} aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}>{onlySaved ? 'Show all' : `Show saved (${saved.length})`}</button>
      </div>}

      {list.length === 0 && <p className={`${card} mt-6`}>{id ? 'This opportunity doesn’t exist.' : 'Nothing matches. Clear the search or filters to see more.'}</p>}
      <div className={`mt-6 grid gap-4 ${id ? '' : 'md:grid-cols-2'}`}>
        {list.map(o => (
          <article key={o.id} className={card}>
            <p className="text-sm text-cyan">{o.category}</p>
            <h2 className="text-lg font-semibold text-white">{o.title}</h2>
            <p className="text-sm text-slate-400">{o.org}, {o.location}</p>
            <p className="mt-3 text-sm">{o.description}</p>
            <p className="mt-2 text-sm text-slate-400">Eligibility: {o.eligibility}</p>
            <p className="text-sm text-slate-400">Deadline: {date(o.deadline)}</p>
            <p className="mt-2 text-sm text-slate-500">{o.link ? <a className="text-cyan" href={o.link} target="_blank" rel="noreferrer">Apply</a> : 'No application link'}</p>
            <div className="mt-4 flex gap-3 text-sm">
              <button className="rounded-lg bg-violet px-4 py-2 font-semibold text-ink" aria-pressed={saved.includes(o.id)} onClick={() => toggle(o.id)}>{saved.includes(o.id) ? 'Saved' : 'Save'}</button>
              {!id && <Link className="rounded-lg border border-white/20 px-4 py-2" to={`/explore/${o.id}`}>View details</Link>}
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
