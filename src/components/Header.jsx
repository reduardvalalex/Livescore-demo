export default function Header({ onLoginClick }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">LiveScore</div>
        <input
          className="search"
          placeholder="Search matches, competitions, teams, players…"
        />
      </div>
      <div className="header-right">
        <button className="ghost">Fantasy</button>
        <button className="ghost">Favorites ★</button>
        <button className="primary" onClick={onLoginClick}>
          Log in
        </button>
      </div>
    </header>
  )
}