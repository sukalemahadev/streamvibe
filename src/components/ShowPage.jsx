
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ShowPage({ watchlist, toggleWatchlist }) {
  const { id } = useParams();

  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchShow() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://api.tvmaze.com/shows/${id}`
        );

        if (!response.ok) {
          throw new Error("Show not found");
        }

        const data = await response.json();
        setShow(data);
      } catch (err) {
        setError("Unable to load this show.");
      } finally {
        setLoading(false);
      }
    }

    fetchShow();
  }, [id]);

  if (loading) {
    return <h2>Loading show details...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  const isInWatchlist = watchlist.includes(show.id);

  return (
    <div className="show-page">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <div className="show-page-content">
        <img
          src={
            show.image?.original ||
            show.image?.medium ||
            "https://placehold.co/300x450?text=No+Image"
          }
          alt={show.name}
        />

        <div className="show-page-info">
          <h1>{show.name}</h1>

          <p>
            Genres: {show.genres?.join(", ") || "Not available"}
          </p>

          <p>
            ⭐ Rating: {show.rating?.average ?? "Not rated"}/10
          </p>

          <div
            dangerouslySetInnerHTML={{
              __html: show.summary || "No summary available.",
            }}
          />

          <button onClick={() => toggleWatchlist(show.id)}>
            {isInWatchlist
              ? "Remove from Watchlist"
              : "+ Add to Watchlist"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowPage;
