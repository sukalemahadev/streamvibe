
import { createContext, useContext, useEffect, useState } from "react";

const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("watchlist")) || [];
    } catch {
      return [];
    }
  });

  const [ratings, setRatings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("showRatings")) || {};
    } catch {
      return {};
    }
  });

  // Save watchlist whenever it changes
  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  // Save ratings whenever they change
  useEffect(() => {
    localStorage.setItem("showRatings", JSON.stringify(ratings));
  }, [ratings]);

  // Add a complete show object
  function addToWatchlist(show) {
    setWatchlist((previous) => {
      if (previous.some((item) => item.id === show.id)) {
        return previous;
      }

      return [
        ...previous,
        {
          id: show.id,
          name: show.name,
          image: show.image,
        },
      ];
    });
  }

  // Remove a show
  function removeFromWatchlist(showId) {
    setWatchlist((previous) =>
      previous.filter((show) => show.id !== showId)
    );
  }

  // Check whether a show is saved
  function isInWatchlist(showId) {
    return watchlist.some((show) => show.id === showId);
  }

  // Save a user's rating for a show
  function setShowRating(showId, rating) {
    setRatings((previous) => ({
      ...previous,
      [showId]: rating,
    }));
  }

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        ratings,
        setShowRating,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
