import { useEffect, useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import { useAuth } from '../contexts/AuthContext'
import FormShell, { button, input } from '../layouts/FormShell'

const fields = [['full_name', 'Full name'], ['college', 'College'], ['degree', 'Degree'], ['department', 'Department'], ['academic_year', 'Academic year'],
  ['technical_skills', 'Technical skills (comma separated)'], ['career_interests', 'Career interests'], ['preferred_role', 'Preferred job role']] as const

export default function Profile() {
  const { session, loading } = useAuth()
  const [form, setForm] = useState<Record<string, string>>({})
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const id = session?.user.id

  useEffect(() => {
    if (!supabase || !id) return
    setState('loading')
    supabase.from('student_profiles').select('*').eq('id', id).maybeSingle().then(({ data, error }) => {
      if (error) return setState('failed')
      setForm(Object.fromEntries(fields.map(([k]) => [k, data?.[k] ?? ''])))
      setState('ready')
    })
  }, [id, attempt])

  if (loading) return <FormShell title="My profile"><p>Loading…</p></FormShell>
  if (!session || !supabase) return <Navigate to="/login" replace />
  const db = supabase

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!form.full_name?.trim()) return setMsg('Enter your full name.')
    setBusy(true); setMsg('')
    const { error } = await db.from('student_profiles').upsert({ ...form, id })
    setMsg(error ? 'Couldn’t save your profile. Try again.' : 'Profile saved.')
    setBusy(false)
  }

  return (
    <FormShell title="My profile">
      <p className="mb-4 text-sm text-slate-400">{session.user.email}</p>
      {state === 'loading' && <p>Loading your profile…</p>}
      {state === 'failed' && <div><p className="mb-3">Couldn’t load your profile. Check that the database setup SQL has been run.</p><button className={button} onClick={() => setAttempt(attempt + 1)}>Try again</button></div>}
      {state === 'ready' && <form onSubmit={save} className="space-y-4">
        {fields.map(([k, label]) => <label key={k} className="block">{label}<input className={input} maxLength={200} required={k === 'full_name'} value={form[k] ?? ''} onChange={e => setForm({ ...form, [k]: e.target.value })} /></label>)}
        <button className={button} disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button>
        {msg && <p role="status" className="text-sm text-cyan">{msg}</p>}
      </form>}
      <button className="mt-6 text-sm text-slate-400 underline" onClick={() => db.auth.signOut()}>Sign out</button>
    </FormShell>
  )
}
