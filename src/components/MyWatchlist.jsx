
import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

function MyWatchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <section className="shows-section" id="my-list">
      <h2>My Watchlist ❤️</h2>

      <div className="shows-container">
        {watchlist.length > 0 ? (
          watchlist.map((show) => (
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

              <button onClick={() => removeFromWatchlist(show.id)}>
                Remove from Watchlist
              </button>
            </div>
          ))
        ) : (
          <p>Your watchlist is empty! Add your favourite shows.</p>
        )}
      </div>
    </section>
  );
}

export default MyWatchlist;
