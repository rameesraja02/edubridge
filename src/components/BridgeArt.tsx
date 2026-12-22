export default function BridgeArt() {
  return (
    <svg viewBox="0 0 800 220" className="my-6 w-full" role="img" aria-label="Animated bridge from learning to career">
      <path d="M40 170 Q400 -20 760 170" fill="none" stroke="#8b5cf6" strokeWidth="4" />
      <path className="flow" d="M40 170 Q400 -20 760 170" fill="none" stroke="#22d3ee" strokeWidth="8" />
      <path d="M20 170H780" stroke="#475569" strokeWidth="6" />
      {[160, 280, 400, 520, 640].map(x => <path key={x} d={`M${x} 170V${x === 400 ? 75 : x === 280 || x === 520 ? 88 : 120}`} stroke="#475569" strokeWidth="2" />)}
      {[['Learn', 60], ['Build', 400], ['Get hired', 740]].map(([t, x], i) => <g key={t} className="float" style={{ animationDelay: `${i}s` }}><circle cx={x} cy="195" r="6" fill="#22d3ee" /><text x={x} y="218" textAnchor="middle" fill="#e2e8f0" fontSize="16">{t}</text></g>)}
    </svg>
  )
}
