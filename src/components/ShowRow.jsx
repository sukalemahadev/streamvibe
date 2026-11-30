
import ShowCard from "./ShowCard";

function ShowRow({ title, shows, savedShows = [], toggleSave }) {
  return (
    <section className="shows-section">
      <h2>{title}</h2>

      <div className="shows-container">
        {shows.length > 0 ? (
          shows.map((show) => (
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

export default ShowRow;
