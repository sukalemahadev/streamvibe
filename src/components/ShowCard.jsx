
function ShowCard({ show, isSaved, toggleSave }) {
  return (
    <div className="show-card">
      <img src={show.poster} alt={show.title} />

      <div className="show-info">
        <h3>{show.title}</h3>
        <p>{show.genre} | {show.year}</p>
        <p>⭐ {show.rating}/10</p>

        <button
          className="save-button"
          onClick={() => toggleSave(show)}
        >
          {isSaved ? "♥ Added to My List" : "+ My List"}
        </button>
      </div>
    </div>
  );
}

export default ShowCard;
