
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import ShowPage from "./components/ShowPage";
import MyWatchlist from "./components/MyWatchlist";
import GenreFilter from "./components/GenreFilter";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";

import "./App.css";

function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [watchlist, setWatchlist] = useState(() => {
    const storedWatchlist = localStorage.getItem("watchlist");
    return storedWatchlist
      ? JSON.parse(storedWatchlist)
      : [];
  });

  // Fetch all shows from TVMaze
  useEffect(() => {
    async function fetchShows() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://api.tvmaze.com/shows"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch shows");
        }

        const data = await response.json();
        setShows(data);
      } catch (err) {
        setError("Unable to load shows. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchShows();
  }, []);

  // Watchlist function
  function toggleWatchlist(showId) {
    setWatchlist((previousWatchlist) => {
      const isAlreadyAdded =
        previousWatchlist.includes(showId);

      const updatedWatchlist = isAlreadyAdded
        ? previousWatchlist.filter((id) => id !== showId)
        : [...previousWatchlist, showId];

      localStorage.setItem(
        "watchlist",
        JSON.stringify(updatedWatchlist)
      );

      return updatedWatchlist;
    });
  }

  // Search TVMaze API
  async function handleSearch(event) {
    event.preventDefault();

    if (!searchTerm.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    setHasSearched(true);

    try {
      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(searchTerm)}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();

      const results = data.map((item) => item.show);

      setSearchResults(results);
    } catch (err) {
      console.error("Search error:", err);
      setSearchResults([]);
    }
  }

  // Genre filtering
  const filteredShows = shows.filter((show) => {
    const matchesSearch = show.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesGenre =
      selectedGenre === "All" ||
      show.genres?.some(
        (genre) =>
          genre.toLowerCase() ===
          selectedGenre.toLowerCase()
      );

    return matchesSearch && matchesGenre;
  });

  const comedyShows = filteredShows.filter((show) =>
    show.genres?.includes("Comedy")
  );

  const sciFiShows = filteredShows.filter((show) =>
    show.genres?.includes("Science-Fiction")
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          loading ? (
            <h2>Loading shows...</h2>
          ) : error ? (
            <h2>{error}</h2>
          ) : (
            <div>
              <Navbar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                watchlistCount={watchlist.length}
                handleSearch={handleSearch}
              />

              <Hero />

              <GenreFilter
                selectedGenre={selectedGenre}
                setSelectedGenre={setSelectedGenre}
              />

              {hasSearched && (
                <>
                  {searchResults.length > 0 ? (
                    <ShowRow
                      title="Search Results"
                      shows={searchResults}
                      watchlist={watchlist}
                      toggleWatchlist={toggleWatchlist}
                    />
                  ) : (
                    <h2>
                      No shows found. Try another search.
                    </h2>
                  )}
                </>
              )}

              <MyWatchlist
                shows={shows}
                watchlist={watchlist}
                toggleWatchlist={toggleWatchlist}
              />

              <ShowRow
                title="Trending Now"
                shows={filteredShows}
                watchlist={watchlist}
                toggleWatchlist={toggleWatchlist}
              />

              <ShowRow
                title="Comedy"
                shows={comedyShows}
                watchlist={watchlist}
                toggleWatchlist={toggleWatchlist}
              />

              <ShowRow
                title="Sci-Fi"
                shows={sciFiShows}
                watchlist={watchlist}
                toggleWatchlist={toggleWatchlist}
              />
            </div>
          )
        }
      />

      <Route
        path="/show/:id"
        element={
          <ShowPage
            watchlist={watchlist}
            toggleWatchlist={toggleWatchlist}
          />
        }
      />
    </Routes>
  );
}

export default App;
