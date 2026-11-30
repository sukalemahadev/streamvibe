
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
          src={
            show.image?.original ||
            show.image?.medium ||
            "https://placehold.co/300x450?text=No+Image"
          }
          alt={show.name}
          className="details-poster"
        />

        <div className="details-content">
          <h2>{show.name}</h2>

          <p>
            {show.genres?.join(", ") || "No genre available"}
          </p>

          <p>
            ⭐ {show.rating?.average ?? "Not rated"}/10
          </p>

          <div
            className="details-description"
            dangerouslySetInnerHTML={{
              __html: show.summary || "No description available.",
            }}
          />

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
