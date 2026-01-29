const matches = [
  { id: 1, comp: 'Premier League', home: 'Leeds', away: 'Arsenal', time: '17:00', live: false },
  { id: 2, comp: 'LaLiga', home: 'Real Madrid', away: 'Barcelona', time: '21:45', live: true },
]

export default function SidebarMatches() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Matches</h2>
        <div className="tabs">
          <button className="tab active">All</button>
          <button className="tab">Live</button>
          <button className="tab">Finished</button>
        </div>
      </div>
      <ul className="match-list">
        {matches.map((m) => (
          <li key={m.id} className="match-item">
            <div className="match-meta">
              <span className="competition">{m.comp}</span>
              {m.live && <span className="live-badge">LIVE</span>}
            </div>
            <div className="teams">
              <span>{m.home}</span>
              <span>vs</span>
              <span>{m.away}</span>
            </div>
            <div className="match-time">{m.time}</div>
          </li>
        ))}
      </ul>
    </aside>
  )
}