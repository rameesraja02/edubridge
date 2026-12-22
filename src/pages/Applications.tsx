import { opportunities } from '../data/opportunities'
import { statuses, useApplications } from '../hooks/useApplications'

const field = 'rounded-lg border border-white/15 bg-panel px-3 py-2 text-sm'

export default function Applications() {
  const { items, loading, error, load, save, remove } = useApplications()
  const untracked = opportunities.filter(o => !items.some(a => a.opportunity_id === o.id))
  return (
    <main className="mx-auto max-w-4xl px-5 py-8">
      <h1 className="text-2xl font-bold text-white">My applications</h1>
      <p className="mt-1 text-sm text-slate-400">A personal tracker. Nothing is sent to any organisation.</p>
      {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error} <button className="underline" onClick={load}>Retry</button></p>}
      {loading ? <p className="mt-4">Loading…</p> : <>
        <select className={`${field} mt-5 w-full`} aria-label="Track an opportunity" value="" onChange={e => save(e.target.value, 'Planning')}>
          <option value="" disabled>Track an opportunity…</option>
          {untracked.map(o => <option key={o.id} value={o.id}>{o.title} ({o.org})</option>)}
        </select>
        {items.length === 0 && <p className="mt-5 text-slate-400">You aren’t tracking anything yet.</p>}
        <ul className="mt-5 space-y-3">
          {items.map(a => {
            const title = opportunities.find(o => o.id === a.opportunity_id)?.title ?? 'Removed opportunity'
            return (
              <li key={a.opportunity_id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-panel/70 p-4">
                <span className="min-w-0 flex-1 font-semibold text-white">{title}</span>
                <select className={field} aria-label={`Status for ${title}`} value={a.status} onChange={e => save(a.opportunity_id, e.target.value)}>
                  {statuses.map(s => <option key={s}>{s}</option>)}
                </select>
                <button className="text-sm text-slate-400 underline" onClick={() => remove(a.opportunity_id)}>Remove</button>
              </li>
            )
          })}
        </ul>
      </>}
    </main>
  )
}
