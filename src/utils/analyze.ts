import { careers } from '../data/careers'
const has = (text: string, word: string) => new RegExp(`(^|[^a-z0-9])${word.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}($|[^a-z0-9+#])`, 'i').test(text)
export function analyze(text: string) {
  const technical = [...new Set([...Object.values(careers).flatMap(c => c[0]), 'Java', 'C++', 'MATLAB', 'AutoCAD', 'SolidWorks'])].filter(s => has(text, s))
  const soft = ['Communication', 'Teamwork', 'Leadership', 'Problem solving', 'Time management'].filter(s => has(text, s))
  const checks: [string, boolean][] = [
    ['Email address', /[\w.+-]+@[\w-]+\.\w+/.test(text)], ['Phone number', /(\+?\d[\s-]?){10,13}/.test(text)],
    ['LinkedIn or GitHub link', /linkedin|github/i.test(text)], ['Summary or objective', /summary|objective|profile/i.test(text)],
    ['Education', /education|academic/i.test(text)], ['Skills section', /skills/i.test(text)],
    ['Experience or internship', /experience|internship/i.test(text)], ['Projects', /projects?/i.test(text)],
  ]
  const score = Math.round(checks.filter(c => c[1]).length / checks.length * 100)
  return { technical, soft, checks, score }
}
