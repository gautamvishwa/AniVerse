import { configureStore } from "@reduxjs/toolkit";

import movieReducer from "../features/movies/movieSlice";
import watchlistReducer from "../features/watchlist/watchlistSlice";

const loadWatchlist = () => {
  try {
    const saved = localStorage.getItem("aniverse-watchlist");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const store = configureStore({
  reducer: {
    movies: movieReducer,

    watchlist: watchlistReducer,
  },

  preloadedState: {
    watchlist: {
      items: loadWatchlist(),
    },
  },
});

store.subscribe(() => {
  try {
    const items = store.getState().watchlist.items;

    localStorage.setItem(
      "aniverse-watchlist",
      JSON.stringify(items)
    );
  } catch (error) {
    console.error("Watchlist could not be saved:", error);
  }
});