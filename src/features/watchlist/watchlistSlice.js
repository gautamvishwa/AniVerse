import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,

  reducers: {
    addToWatchlist: (state, action) => {
      const item = action.payload;

      const exists = state.items.some(
        (saved) =>
          saved.id === item.id &&
          saved.media_type === item.media_type
      );

      if (!exists) {
        state.items.push(item);
      }
    },

    removeFromWatchlist: (state, action) => {
      const { id, media_type } = action.payload;

      state.items = state.items.filter(
        (item) =>
          !(
            item.id === id &&
            item.media_type === media_type
          )
      );
    },

    clearWatchlist: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToWatchlist,
  removeFromWatchlist,
  clearWatchlist,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;