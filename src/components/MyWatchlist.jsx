
import ShowCard from "./ShowCard";

function MyWatchlist({
  shows,
  watchlist,
  toggleWatchlist,
  onSelect,
}) {
  const watchlistShows = shows.filter((show) =>
    watchlist.includes(show.id)
  );

  return (
    <section className="shows-section" id="my-list">
      <h2>My Watchlist ❤️</h2>

      <div className="shows-container">
        {watchlistShows.length > 0 ? (
          watchlistShows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              isInWatchlist={true}
              toggleWatchlist={toggleWatchlist}
              onSelect={onSelect}
            />
          ))
        ) : (
          <p>
            Your watchlist is empty! Add your favourite
            shows to watch them later.
          </p>
        )}
      </div>
    </section>
  );
}

export default MyWatchlist;
