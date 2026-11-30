
function Navbar({ searchTerm, setSearchTerm, watchlistCount }) {
  return (
    <nav className="navbar">
      <h2 className="logo">StreamVibe</h2>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">TV Shows</a>
        <a href="#">Movies</a>
        <a href="#my-list">
         My Watchlist ({watchlistCount})
        </a>
      </div>

      <div className="search-box">
  <input
    type="text"
    placeholder="Search shows..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="search-input"
  />

  {searchTerm && (
    <button
      className="clear-search"
      onClick={() => setSearchTerm("")}
    >
      ✕
    </button>
  )}
</div>

        <span>👤</span>
      
    </nav>
  );
}

export default Navbar;
