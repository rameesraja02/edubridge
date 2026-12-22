import { Link } from 'react-router-dom'
import { careers } from '../data/careers'
import { opportunities } from '../data/opportunities'
import { recommend, split } from '../utils/match'

export default function Insights({ profile, saved }: { profile: Record<string, string>; saved: string[] }) {
  const tips: [string, string][] = []
  const role = Object.keys(careers).find(c => c.toLowerCase() === profile.preferred_role?.trim().toLowerCase())
  if (role) {
    const next = split(profile.technical_skills ?? '', careers[role][0]).missing[0]
    tips.push(next ? [`Next skill for ${role}: ${next}.`, '/roadmap'] : [`You cover the core ${role} skills. Build: ${careers[role][1]}.`, '/roadmap'])
  } else tips.push(['Set your preferred job role to one of the roadmap careers for targeted advice.', '/profile'])
  const today = new Date().toLocaleDateString('en-CA')
  const soon = opportunities.filter(o => saved.includes(o.id) && o.deadline >= today).sort((a, b) => a.deadline.localeCompare(b.deadline))[0]
  if (soon) tips.push([`${soon.title} closes in ${Math.round((Date.parse(soon.deadline) - Date.parse(today)) / 864e5)} days.`, `/explore/${soon.id}`])
  const best = recommend(profile, saved)[0]
  if (best) tips.push([`Your strongest match is ${best.o.title} (${best.score}%).`, `/explore/${best.o.id}`])
  return (
    <section className="glow rounded-2xl border border-cyan/30 bg-panel/70 p-5 md:col-span-2">
      <h2 className="font-semibold text-white">Smart insights</h2>
      <ul className="mt-3 space-y-2 text-sm">{tips.map(([t, to]) => <li key={t} className="slide"><Link className="hover:text-cyan" to={to}>{t} →</Link></li>)}</ul>
    </section>
  )
}
