import MyWatchlist from "./components/MyWatchlist";
import ShowModal from "./components/ShowModal";
import GenreFilter from "./components/GenreFilter";
import { useState } from "react";
import shows from "./data/shows";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";

import ShowDetails from "./components/ShowDetails";

import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const [selectedShow, setSelectedShow] = useState(null);

  const [watchlist, setWatchlist] = useState(() => {
  const storedWatchlist = localStorage.getItem("watchlist");
  return storedWatchlist ? JSON.parse(storedWatchlist) : [];
});

  const [savedShows, setSavedShows] = useState(() => {
    const storedShows = localStorage.getItem("savedShows");
    return storedShows ? JSON.parse(storedShows) : [];
  });

  function toggleSave(show) {
    setSavedShows((previousShows) => {
      const alreadySaved = previousShows.some(
        (item) => item.id === show.id
      );




      const newShows = alreadySaved
        ? previousShows.filter((item) => item.id !== show.id)
        : [...previousShows, show];

      localStorage.setItem(
        "savedShows",
        JSON.stringify(newShows)
      );

      return newShows;
    });
  }

function toggleWatchlist(showId) {
  setWatchlist((previousWatchlist) => {
    const isAlreadyAdded = previousWatchlist.includes(showId);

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


  const filteredShows = shows.filter((show) => {
  const matchesSearch = show.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesGenre =
    selectedGenre === "All" ||
    show.genre.toLowerCase() === selectedGenre.toLowerCase();

  return matchesSearch && matchesGenre;
});

  const comedyShows = filteredShows.filter((show) =>
    show.genre.toLowerCase().includes("comedy")
  );

  const sciFiShows = filteredShows.filter((show) =>
    show.genre.toLowerCase().includes("sci-fi")
  );

  const isInWatchlist = selectedShow
  ? watchlist.includes(selectedShow.id)
  : false;

  return (
    <div>
      <Navbar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  watchlistCount={watchlist.length}
/>

      <Hero />
      <GenreFilter
       selectedGenre={selectedGenre}
       setSelectedGenre={setSelectedGenre}
       />
       <MyWatchlist
        shows={shows}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
        onSelect={setSelectedShow}
      />

      <ShowRow
        title="Trending Now"
        shows={filteredShows}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
        onSelect={setSelectedShow}
      />

      <ShowRow
        title="Comedy"
        shows={comedyShows}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
        onSelect={setSelectedShow}
      />

      <ShowRow
        title="Sci-Fi"
        shows={sciFiShows}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
        onSelect={setSelectedShow}
      />

      

      <ShowModal
       show={selectedShow}
       onClose={() => setSelectedShow(null)}
       isInWatchlist={isInWatchlist}
       toggleWatchlist={toggleWatchlist}
       />
    </div>
  );
}

export default App;
