import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../services/supabase'
import { loadOpportunities } from '../services/opportunities'
import { opportunities } from '../data/opportunities'
import { categories, type Opportunity } from '../types/opportunity'
import { useAuth } from '../contexts/AuthContext'

const field = 'w-full rounded-lg border border-white/15 bg-panel px-3 py-2 text-sm'
const inputs = ['title', 'org', 'location', 'eligibility', 'deadline', 'description', 'link', 'skills', 'careers']
const list = (s: string) => s.split(',').map(x => x.trim()).filter(Boolean)

export default function Admin() {
  const id = useAuth().session?.user.id
  const [admin, setAdmin] = useState<boolean>()
  const [stats, setStats] = useState('')
  const [form, setForm] = useState<Record<string, string>>({ category: categories[0] })
  const [msg, setMsg] = useState('')
  useEffect(() => {
    if (!supabase || !id) return
    const db = supabase
    db.from('admins').select('user_id').eq('user_id', id).maybeSingle().then(async ({ data }) => {
      setAdmin(Boolean(data))
      if (!data) return
      const [s, a] = await Promise.all(['student_profiles', 'applications'].map(t => db.from(t).select('*', { count: 'exact', head: true })))
      setStats(`${s.count ?? '?'} student profiles, ${a.count ?? '?'} tracked applications`)
    })
  }, [id])
  if (admin === undefined) return <p className="p-8">Checking access…</p>
  if (!admin) return <p className="p-8">This page is for administrators only.</p>

  async function finish(error: unknown, ok: string) {
    if (error) return setMsg('That didn’t save. Check the fields; links must start with https://')
    await loadOpportunities(); setForm({ category: categories[0] }); setMsg(ok)
  }
  async function save(e: FormEvent) {
    e.preventDefault()
    const row = { ...form, link: form.link || null, skills: list(form.skills ?? ''), careers: list(form.careers ?? '') }
    finish((await supabase!.from('opportunities').upsert(row)).error, 'Saved.')
  }
  const edit = (o: Opportunity) => setForm({ ...o, link: o.link ?? '', skills: (o.skills ?? []).join(', '), careers: (o.careers ?? []).join(', ') } as Record<string, string>)

  return (
    <main className="mx-auto max-w-3xl px-5 py-8">
      <h1 className="text-2xl font-bold text-white">Admin</h1>
      <p className="text-sm text-slate-400">{stats} · {opportunities.length} opportunities</p>
      <form onSubmit={save} className="mt-5 grid gap-3 md:grid-cols-2">
        <select aria-label="category" className={field} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{categories.map(c => <option key={c}>{c}</option>)}</select>
        {inputs.map(k => <input key={k} aria-label={k} placeholder={k === 'skills' || k === 'careers' ? `${k} (comma separated)` : k} type={k === 'deadline' ? 'date' : 'text'} required={!['link', 'skills', 'careers'].includes(k)} className={field} value={form[k] ?? ''} onChange={e => setForm({ ...form, [k]: e.target.value })} />)}
        <button className="rounded-lg bg-violet px-4 py-2 font-semibold text-ink">{form.id ? 'Update' : 'Add'} opportunity</button>
        {form.id && <button type="button" onClick={() => setForm({ category: categories[0] })}>Cancel edit</button>}
      </form>
      {msg && <p role="status" className="mt-3 text-cyan">{msg}</p>}
      <ul className="mt-6 space-y-2">{opportunities.map(o => <li key={o.id} className="flex gap-3 rounded-xl border border-white/10 p-3 text-sm">
        <span className="flex-1">{o.title}</span>
        <button className="text-cyan" onClick={() => edit(o)}>Edit</button>
        <button className="text-rose-300" onClick={async () => { if (window.confirm(`Delete ${o.title}?`)) finish((await supabase!.from('opportunities').delete().eq('id', o.id)).error, 'Deleted.') }}>Delete</button>
      </li>)}</ul>
    </main>
  )
}
