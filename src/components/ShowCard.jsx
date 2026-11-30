import { Link } from "react-router-dom";
function ShowCard({
  show,
  isInWatchlist,
  toggleWatchlist,
  onSelect,
}) {
  return (
    <div className="show-card">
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

      <p>
        {show.genres?.join(", ") || "No genre"}
      </p>

      <p>
        Year: {show.premiered?.slice(0, 4) || "N/A"}
      </p>

      <p>
        ⭐ {show.rating?.average ?? "Not rated"}
      </p>

      <Link
  to={`/show/${show.id}`}
  className="details-link"
>
  View Details
</Link>

      <button onClick={() => toggleWatchlist(show.id)}>
        {isInWatchlist
          ? "Remove from Watchlist"
          : "+ Add to Watchlist"}
      </button>
    </div>
  );
}

export default ShowCard;
