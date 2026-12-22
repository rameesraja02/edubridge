import { useState } from 'react'
import { analyze } from '../utils/analyze'

async function readPdf(file: File) {
  const pdfjs = await import('pdfjs-dist')
  pdfjs.GlobalWorkerOptions.workerSrc = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
  const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise
  let text = ''
  for (let n = 1; n <= pdf.numPages; n++) {
    const content = await (await pdf.getPage(n)).getTextContent()
    text += content.items.map(i => ('str' in i ? i.str + (i.hasEOL ? '\n' : '') : '')).join('') + '\n'
  }
  return text
}

const card = 'mt-4 rounded-2xl border border-white/10 bg-panel/70 p-5'

export default function Resume() {
  const [result, setResult] = useState<ReturnType<typeof analyze>>()
  const [msg, setMsg] = useState('')
  async function pick(file?: File) {
    if (!file) return
    setResult(undefined)
    if (file.type !== 'application/pdf' || file.size > 5e6) return setMsg('Choose a PDF under 5 MB.')
    setMsg('Reading your resume…')
    try {
      const text = await readPdf(file)
      if (text.trim().length < 50) return setMsg('No readable text found. Scanned image resumes aren’t supported.')
      setResult(analyze(text)); setMsg('')
    } catch { setMsg('Couldn’t read that PDF. Try exporting it again.') }
  }
  const tags = (list: string[]) => list.length ? list.map(s => <span key={s} className="mr-2 mb-2 inline-block rounded-full bg-violet/25 px-3 py-1 text-sm">{s}</span>) : <p className="text-sm text-slate-400">None detected</p>
  return (
    <main className="mx-auto max-w-3xl px-5 py-8">
      <h1 className="text-2xl font-bold text-white">Resume analyzer</h1>
      <p className="mt-1 text-sm text-slate-400">Checked in your browser, never uploaded. A keyword check, not a hiring prediction.</p>
      <input className="mt-5 w-full rounded-2xl border border-dashed border-cyan/50 p-6" type="file" accept="application/pdf" aria-label="Upload resume PDF" onChange={e => pick(e.target.files?.[0])} />
      {msg && <p role="status" className="mt-3">{msg}</p>}
      {result && <>
        <section className={card}><h2 className="font-semibold">Completeness: {result.score}%</h2><progress className="w-full accent-violet" value={result.score} max={100} /></section>
        <section className={card}><h2 className="mb-3 font-semibold">Technical skills</h2>{tags(result.technical)}<h2 className="my-3 font-semibold">Soft skills</h2>{tags(result.soft)}</section>
        <section className={card}>{result.checks.map(([name, ok]) => <p key={name} className={ok ? 'text-sm' : 'text-sm text-rose-300'}>{ok ? '✓ Found: ' : '✗ Add: '}{name}</p>)}</section>
      </>}
    </main>
  )
}
