import { opportunities } from '../data/opportunities'

const alias: Record<string, string> = { js: 'javascript', reactjs: 'react', 'react.js': 'react', node: 'node.js', nodejs: 'node.js', ml: 'machine learning', html5: 'html', css3: 'css' }
const norm = (s: string) => alias[s.trim().toLowerCase()] ?? s.trim().toLowerCase()
export function split(skills: string, required: string[]) {
  const mine = new Set(skills.split(/[,;\n]/).map(norm).filter(Boolean))
  return { have: required.filter(s => mine.has(norm(s))), missing: required.filter(s => !mine.has(norm(s))) }
}

// opportunity id -> [useful skills, related careers]
const tags: Record<string, [string[], string[]]> = {
  '1': [['HTML', 'CSS', 'JavaScript', 'React'], ['Full Stack Developer', 'UI/UX Designer']],
  '2': [['JavaScript', 'Git'], ['Full Stack Developer', 'AI/ML Engineer']],
  '3': [[], []],
  '4': [['Python', 'Pandas'], ['Data Analyst', 'AI/ML Engineer']],
  '5': [['AWS', 'Networking'], ['Cloud Engineer', 'Cybersecurity Analyst']],
}

export function recommend(profile: Record<string, string>, savedIds: string[]) {
  const interests = `${profile.career_interests ?? ''} ${profile.preferred_role ?? ''}`.toLowerCase()
  const savedTypes = opportunities.filter(o => savedIds.includes(o.id)).map(o => o.category)
  const today = new Date().toLocaleDateString('en-CA')
  return opportunities.filter(o => o.deadline >= today).map(o => {
    const [skills, careers] = o.skills ? [o.skills, o.careers ?? []] : tags[o.id] ?? [[], []]
    const { have } = split(profile.technical_skills ?? '', skills)
    const parts: [number, number, string][] = [] // earned, possible, reason
    if (skills.length) parts.push([60 * have.length / skills.length, 60, `${have.length} of ${skills.length} skills`])
    if (careers.length) { const hit = careers.find(c => interests.includes(c.toLowerCase())); parts.push([hit ? 30 : 0, 30, hit ? `fits ${hit}` : 'no career match']) }
    const saved = savedTypes.includes(o.category)
    parts.push([saved ? 10 : 0, 10, saved ? 'a category you save' : 'category not saved yet'])
    const score = Math.round(100 * parts.reduce((s, p) => s + p[0], 0) / parts.reduce((s, p) => s + p[1], 0))
    return { o, score, why: parts.map(p => p[2]).join(', ') }
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score)
}
