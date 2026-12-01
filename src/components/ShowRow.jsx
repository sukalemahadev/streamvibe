
import ShowCard from "./ShowCard";

function ShowRow({ title, shows }) {
  return (
    <section className="shows-section">
      <h2>{title}</h2>

      <div className="shows-container">
        {shows.length > 0 ? (
          shows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
            />
          ))
        ) : (
          <p>No shows available.</p>
        )}
      </div>
    </section>
  );
}

export default ShowRow;
