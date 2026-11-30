
function ShowModal({
  show,
  onClose,
  isInWatchlist,
  toggleWatchlist,
}) {
  if (!show) return null;

  return (
    <div className="details-overlay" onClick={onClose}>
      <div
        className="details-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-button"
          onClick={onClose}
        >
          ✕
        </button>

        <img
          src={show.poster}
          alt={show.title}
          className="details-poster"
        />

        <div className="details-content">
          <h2>{show.title}</h2>

          <p>
            {show.genre} | {show.year} | ⭐ {show.rating}/10
          </p>

          <p className="details-description">
            {show.description || "No description available."}
          </p>

          <button
            className="save-button"
            onClick={() => toggleWatchlist(show.id)}
          >
            {isInWatchlist
              ? "Remove from Watchlist"
              : "+ Add to Watchlist"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;
