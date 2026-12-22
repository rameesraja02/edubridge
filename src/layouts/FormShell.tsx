import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
export const input = 'w-full rounded-lg border border-white/15 bg-ink px-3 py-2'
export const button = 'w-full rounded-lg bg-violet px-4 py-2 font-semibold text-ink disabled:opacity-50'
export default function FormShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-md px-5 py-10">
      <Link to="/" className="text-sm text-cyan">Back to home</Link>
      <h1 className="my-5 text-2xl font-bold text-white">{title}</h1>
      {children}
    </main>
  )
}
