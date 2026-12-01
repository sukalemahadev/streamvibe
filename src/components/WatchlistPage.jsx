
import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div className="watchlist-page">
      <h1>My Watchlist ❤️</h1>

      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      {watchlist.length === 0 ? (
        <p>Your watchlist is empty. Add your favourite shows!</p>
      ) : (
        <div className="shows-container">
          {watchlist.map((show) => (
            <div className="show-card" key={show.id}>
              <Link to={`/show/${show.id}`}>
                <img
                  src={
                    show.image?.medium ||
                    "https://placehold.co/300x450?text=No+Image"
                  }
                  alt={show.name}
                />
              </Link>

              <h3>{show.name}</h3>

              <Link
                to={`/show/${show.id}`}
                className="details-link"
              >
                View Details
              </Link>

              <button
                onClick={() => removeFromWatchlist(show.id)}
              >
                Remove from Watchlist
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WatchlistPage;
