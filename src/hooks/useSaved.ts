import { useState } from 'react'
const KEY = 'edubridge:saved'
function load(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
}
export function useSaved() {
  const [saved, setSaved] = useState(load)
  const toggle = (id: string) => {
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id]
    setSaved(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* saving lasts for this visit only */ }
  }
  return { saved, toggle }
}
