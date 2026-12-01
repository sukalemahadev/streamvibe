import { Link } from "react-router-dom";
function Navbar({
  searchTerm,
  setSearchTerm,
  watchlistCount,
  handleSearch,
}) {
  return (
    <nav className="navbar">
      <h2 className="logo">StreamVibe</h2>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">TV Shows</a>
        <a href="#">Movies</a>
        <Link to="/watchlist">
             My Watchlist ({watchlistCount}) ❤️
            </Link>
        
      </div>

      <form className="search-box" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search shows..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        {searchTerm && (
          <button
            type="button"
            className="clear-search"
            onClick={() => setSearchTerm("")}
          >
            ✕
          </button>
        )}

        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <span>👤</span>
    </nav>
  );
}

export default Navbar;
