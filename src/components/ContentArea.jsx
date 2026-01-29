export default function ContentArea() {
  return (
    <section className="content">
      <div className="featured-card">
        <h2>Premier League</h2>
        <div className="featured-match">
          <div className="teams">
            <span className="team home">Leeds</span>
            <span className="score">0 - 0</span>
            <span className="team away">Arsenal</span>
          </div>
          <div className="kickoff">Kick-off: 31.01.2026 · 17:00</div>
          <div className="odds-row">
            <button>1 · 6.00</button>
            <button>X · 4.20</button>
            <button>2 · 1.53</button>
          </div>
        </div>
      </div>

      <div className="top-players">
        <h3>Top players</h3>
        <ul>
          <li>#1 Andreas Schjelderup · Rating 10</li>
          <li>#2 Lamine Yamal · Rating 10</li>
          <li>#3 Ivan Toney · Rating 10</li>
        </ul>
      </div>
    </section>
  )
}