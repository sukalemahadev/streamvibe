
import ShowCard from "./ShowCard";

function MyListSection({ savedShows, toggleSave }) {
  return (
    <section className="shows-section" id="my-list">
      <h2>My List ❤️</h2>

      <div className="shows-container">
        {savedShows.length > 0 ? (
          savedShows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              isSaved={true}
              toggleSave={toggleSave}
            />
          ))
        ) : (
          <p>Your list is empty. Add your favourite shows!</p>
        )}
      </div>
    </section>
  );
}

export default MyListSection;
