import { Link } from 'react-router-dom'
export default function NotFound() {
  return <main className="p-10 text-center"><h1 className="text-3xl font-bold">Page not found</h1><Link className="mt-4 inline-block text-cyan underline" to="/">Back to home</Link></main>
}
