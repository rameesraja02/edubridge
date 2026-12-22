import { supabase } from './supabase'
import { opportunities } from '../data/opportunities'
// Replaces the built-in samples in place; keeps them if the database can't be read
export async function loadOpportunities() {
  if (!supabase) return
  try {
    const { data } = await supabase.from('opportunities').select('*').abortSignal(AbortSignal.timeout(4000))
    if (data) opportunities.splice(0, opportunities.length, ...data)
  } catch { /* samples stay */ }
}
