
import { useState } from "react";
import shows from "./data/shows";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import MyListSection from "./components/MyListSection";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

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

  const filteredShows = shows.filter((show) =>
    show.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const comedyShows = filteredShows.filter((show) =>
    show.genre.toLowerCase().includes("comedy")
  );

  const sciFiShows = filteredShows.filter((show) =>
    show.genre.toLowerCase().includes("sci-fi")
  );

  return (
    <div>
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Hero />

      <ShowRow
        title="Trending Now"
        shows={filteredShows}
        savedShows={savedShows}
        toggleSave={toggleSave}
      />

      <ShowRow
        title="Comedy"
        shows={comedyShows}
        savedShows={savedShows}
        toggleSave={toggleSave}
      />

      <ShowRow
        title="Sci-Fi"
        shows={sciFiShows}
        savedShows={savedShows}
        toggleSave={toggleSave}
      />

      <MyListSection
        savedShows={savedShows}
        toggleSave={toggleSave}
      />
    </div>
  );
}

export default App;
