
function ShowCard({
  show,
  isInWatchlist,
  toggleWatchlist,
  onSelect,
}) {
  return (
    <div className="show-card">
      <img
        src={show.poster}
        alt={show.title}
        onClick={() => onSelect(show)}
      />

      <div className="show-info">
        <h3>{show.title}</h3>
        <p>{show.genre} | {show.year}</p>
        <p>⭐ {show.rating}/10</p>

        <button
          className="details-button"
          onClick={() => onSelect(show)}
        >
          View Details
        </button>

        <button
          className="save-button"
          onClick={() => toggleWatchlist(show.id)}
        >
          {isInWatchlist ? "Remove" : "+ Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

export default ShowCard;
