import { Component, type ReactNode } from 'react'
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed
      ? <div role="alert" className="p-8"><p>Something went wrong.</p><button className="mt-3 text-cyan underline" onClick={() => location.reload()}>Reload the page</button></div>
      : this.props.children
  }
}
