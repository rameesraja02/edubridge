import { useState } from 'react'
import BridgeArt from '../components/BridgeArt'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const nav = [['Home', 'home'], ['Explore opportunities', 'opportunities'], ['Features', 'features'], ['About', 'about']]
const samples = [
  { title: 'Frontend Internship', org: 'Sample Labs', type: 'Internship', place: 'Remote' },
  { title: 'Campus Build Hackathon', org: 'Demo College', type: 'Hackathon', place: 'Chennai' },
  { title: 'Merit Scholarship', org: 'Example Trust', type: 'Scholarship', place: 'India' },
]
const features = [
  ['Opportunity explorer', 'Find internships, hackathons, scholarships and courses in one place.'],
  ['Resume analyzer', 'See which sections and skills your resume is missing.'],
  ['Career roadmap', 'Follow learning stages and tick off tasks as you go.'],
]
const faqs = [
  ['Is EduBridge free?', 'The core features are designed to work without any paid AI service.'],
  ['Are these listings real?', 'No. Listings shown here are sample data for demonstration.'],
]
const card = 'rounded-2xl border border-white/10 bg-panel/70 p-5 backdrop-blur'

export default function Landing() {
  const [open, setOpen] = useState(false)
  const { session } = useAuth()
  return (
    <div id="home" className="overflow-x-hidden">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-ink/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <a href="#home" className="text-xl font-bold text-white">EduBridge</a>
          <button className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
          <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 text-sm md:flex md:w-auto md:flex-row md:gap-7`}>
            {nav.map(([label, id]) => <li key={id}>{id === 'opportunities'
              ? <Link className="hover:text-cyan" to="/explore">{label}</Link>
              : <a className="hover:text-cyan" href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>}</li>)}
            {session ? <li><Link to="/dashboard">Dashboard</Link></li> : <><li><Link to="/login">Sign in</Link></li><li><Link className="text-cyan" to="/register">Get started</Link></li></>}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section className="grid items-center gap-12 py-20 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">Your Future Starts With The Right Opportunity.</h1>
            <p className="mt-5 max-w-lg text-slate-400">Discover opportunities, develop industry-ready skills and build a career that matches your ambitions.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/explore" className="rounded-lg bg-linear-to-r from-violet to-cyan px-5 py-3 font-semibold text-ink">Explore opportunities</Link>
              <a href="#features" className="rounded-lg border border-white/20 px-5 py-3 font-semibold">Build your career</a>
            </div>
          </div>
          <div id="opportunities" className="scroll-mt-24 space-y-3">
            <p className="text-sm text-slate-400">Sample listings, not live openings</p>
            {samples.map((s, i) => (
              <article key={s.title} style={{ animationDelay: `${i * 1.2}s` }} className={`float ${card} ${i === 1 ? 'md:ml-8' : ''}`}>
                <h2 className="font-semibold text-white">{s.title}</h2>
                <p className="text-sm text-slate-400">{s.org}, {s.place}</p>
                <span className="mt-2 inline-block text-sm text-cyan">{s.type}</span>
              </article>
            ))}
          </div>
        </section>

        <BridgeArt />

        <section id="features" className="scroll-mt-24 py-14">
          <h2 className="text-2xl font-bold text-white">What you’ll be able to do</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {features.map(([t, d]) => <div key={t} className={card}><h3 className="font-semibold text-white">{t}</h3><p className="mt-2 text-sm text-slate-400">{d}</p></div>)}
          </div>
        </section>

        <section id="about" className="scroll-mt-24 py-14">
          <h2 className="text-2xl font-bold text-white">About EduBridge</h2>
          <p className="mt-4 max-w-2xl text-slate-400">A student platform that connects college learners with opportunities and a clear path to the skills each career needs.</p>
          <div className="mt-8 max-w-2xl space-y-3">
            {faqs.map(([q, a]) => <details key={q} className={card}><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-slate-400">{a}</p></details>)}
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">© 2026 EduBridge</footer>
    </div>
  )
}
