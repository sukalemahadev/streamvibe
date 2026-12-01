
import { useWatchlist } from "../context/WatchlistContext";

function StarRating({ showId }) {
  const { ratings, setShowRating } = useWatchlist();

  const currentRating = ratings[showId] || 0;

  return (
    <div className="star-rating">
      <p>Rate this show:</p>

      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setShowRating(showId, star)}
            aria-label={`Rate ${star} out of 5 stars`}
            style={{
              background: "transparent",
              border: "none",
              color: star <= currentRating ? "#ffc107" : "#888",
              fontSize: "28px",
              padding: "2px",
              cursor: "pointer",
            }}
          >
            ★
          </button>
        ))}
      </div>

      <p>
        {currentRating > 0
          ? `Your rating: ${currentRating}/5`
          : "You haven't rated this show yet."}
      </p>
    </div>
  );
}

export default StarRating;
