
import shows from "../data/shows";
import ShowCard from "./ShowCard";

function ShowsSection({ searchTerm, savedShows, toggleSave }) {
  const filteredShows = shows.filter((show) =>
    show.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="shows-section">
      <h2>Popular Shows</h2>

      <div className="shows-container">
        {filteredShows.length > 0 ? (
          filteredShows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              isSaved={savedShows.some(
                (item) => item.id === show.id
              )}
              toggleSave={toggleSave}
            />
          ))
        ) : (
          <p>No shows found!</p>
        )}
      </div>
    </section>
  );
}

export default ShowsSection;
