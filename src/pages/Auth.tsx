import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import { useAuth } from '../contexts/AuthContext'
import FormShell, { button, input } from '../layouts/FormShell'

type Mode = 'login' | 'register' | 'forgot' | 'reset'
const titles = { login: 'Sign in', register: 'Create your account', forgot: 'Reset your password', reset: 'Choose a new password' }

export default function Auth({ mode }: { mode: Mode }) {
  const { session, loading } = useAuth()
  const go = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  if (loading) return <FormShell title={titles[mode]}><p>Loading…</p></FormShell>
  if (session && (mode === 'login' || mode === 'register')) return <Navigate to="/dashboard" replace />
  if (mode === 'reset' && !session) return <FormShell title={titles.reset}><p>This link is invalid or has expired. <Link className="text-cyan" to="/forgot-password">Request a new one</Link>.</p></FormShell>

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!supabase) return setMsg('Supabase isn’t configured. Check your .env file and restart the server.')
    setBusy(true); setMsg('')
    try {
      const auth = supabase.auth
      const { error } =
        mode === 'login' ? await auth.signInWithPassword({ email, password }) :
        mode === 'register' ? await auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/profile` } }) :
        mode === 'forgot' ? await auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` }) :
        await auth.updateUser({ password })
      if (error) setMsg(error.message)
      else if (mode === 'register') setMsg('Check your email to confirm your account.')
      else if (mode === 'forgot') setMsg('If that email is registered, a reset link is on its way.')
      else if (mode === 'reset') go('/profile')
    } catch { setMsg('Something went wrong. Check your connection and try again.') }
    finally { setBusy(false) }
  }

  return (
    <FormShell title={titles[mode]}>
      <form onSubmit={submit} className="space-y-4">
        {mode !== 'reset' && <label className="block">Email<input className={input} type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} /></label>}
        {mode !== 'forgot' && <label className="block">Password<input className={input} type="password" required minLength={mode === 'login' ? undefined : 8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={e => setPassword(e.target.value)} /></label>}
        <button className={button} disabled={busy}>{busy ? 'Please wait…' : titles[mode]}</button>
        {msg && <p role="status" className="text-sm text-cyan">{msg}</p>}
      </form>
      <p className="mt-5 flex gap-5 text-sm text-slate-400">
        {mode === 'login' && <><Link to="/register">Create an account</Link><Link to="/forgot-password">Forgot password?</Link></>}
        {(mode === 'register' || mode === 'forgot') && <Link to="/login">Back to sign in</Link>}
      </p>
    </FormShell>
  )
}
