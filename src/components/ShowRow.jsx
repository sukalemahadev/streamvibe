
import ShowCard from "./ShowCard";

function ShowRow({
  title,
  shows,
  watchlist,
  toggleWatchlist,
  onSelect,
}) {
  return (
    <section className="shows-section">
      <h2>{title}</h2>

      <div className="shows-container">
        {shows.length > 0 ? (
          shows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              isInWatchlist={watchlist.includes(show.id)}
              toggleWatchlist={toggleWatchlist}
              onSelect={onSelect}
            />
          ))
        ) : (
          <p>No shows found!</p>
        )}
      </div>
    </section>
  );
}

export default ShowRow;
