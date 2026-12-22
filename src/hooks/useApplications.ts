import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../services/supabase'
import { useAuth } from '../contexts/AuthContext'

export const statuses = ['Planning', 'Applied', 'Interview', 'Selected', 'Rejected']
export interface Application { opportunity_id: string; status: string }

export function useApplications() {
  const uid = useAuth().session?.user.id
  const [items, setItems] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    if (!supabase || !uid) return
    const res = await supabase.from('applications').select('opportunity_id, status').eq('user_id', uid)
    setError(res.error ? 'Couldn’t load applications. Check that 002_applications.sql has been run.' : '')
    if (res.data) setItems(res.data)
    setLoading(false)
  }, [uid])
  useEffect(() => { load() }, [load])

  // user_id is filled in by the database default
  async function save(opportunity_id: string, status: string) {
    const res = await supabase!.from('applications').upsert({ opportunity_id, status }, { onConflict: 'user_id,opportunity_id' })
    if (res.error) setError('Couldn’t save that change. Try again.')
    else await load()
  }
  async function remove(id: string) {
    const res = await supabase!.from('applications').delete().eq('opportunity_id', id)
    if (res.error) setError('Couldn’t remove it. Try again.')
    else await load()
  }
  return { items, loading, error, load, save, remove }
}
