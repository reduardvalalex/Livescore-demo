
export default function SportsNav() {
  const sports = ['Trending', 'Football', 'Tennis', 'Basketball', 'Esports', 'More']

  return (
    <nav className="sports-nav">
      {sports.map((sport) => (
        <button
          key={sport}
          className={`sports-pill ${sport === 'Football' ? 'active' : ''}`}
        >
          {sport}
        </button>
      ))}
    </nav>
  )
}