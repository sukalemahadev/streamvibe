import StarRating from "./StarRating";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

function ShowPage() {
  const { id } = useParams();

  const {
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  } = useWatchlist();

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

  if (loading) return <h2>Loading show details...</h2>;

  if (error) return <h2>{error}</h2>;

  const saved = isInWatchlist(show.id);

  function handleWatchlist() {
    if (saved) {
      removeFromWatchlist(show.id);
    } else {
      addToWatchlist(show);
    }
  }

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
          <StarRating showId={show.id} />

          <div
            dangerouslySetInnerHTML={{
              __html: show.summary || "No summary available.",
            }}
          />

          <button onClick={handleWatchlist}>
            {saved ? "Remove from Watchlist" : "+ Add to Watchlist"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowPage;
