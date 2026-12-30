import { createSlice } from "@reduxjs/toolkit";

import {
  fetchPopularMovies,
  fetchAnimeSeries,
  searchMovies,
  fetchMovieDetails,
} from "./movieThunks";

const initialState = {
  popularMovies: [],
  animeSeries: [],
  searchResults: [],
  selectedMovie: null,

  loading: false,
  animeLoading: false,
  searchLoading: false,
  detailsLoading: false,

  error: null,
  animeError: null,
  searchError: null,
  detailsError: null,
};

const movieSlice = createSlice({
  name: "movies",
  initialState,

  reducers: {
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.searchError = null;
    },

    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
      state.detailsError = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // POPULAR MOVIES
      .addCase(fetchPopularMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.popularMovies = action.payload;
      })
      .addCase(fetchPopularMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ANIME
      .addCase(fetchAnimeSeries.pending, (state) => {
        state.animeLoading = true;
        state.animeError = null;
      })
      .addCase(fetchAnimeSeries.fulfilled, (state, action) => {
        state.animeLoading = false;
        state.animeSeries = action.payload;
      })
      .addCase(fetchAnimeSeries.rejected, (state, action) => {
        state.animeLoading = false;
        state.animeError = action.payload;
      })

      // SEARCH
      .addCase(searchMovies.pending, (state) => {
        state.searchLoading = true;
        state.searchError = null;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.searchLoading = false;
        state.searchError = action.payload;
      })

      // DETAILS
      .addCase(fetchMovieDetails.pending, (state) => {
        state.detailsLoading = true;
        state.selectedMovie = null;
        state.detailsError = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.selectedMovie = action.payload;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.detailsLoading = false;
        state.detailsError = action.payload;
      });
  },
});

export const {
  clearSearchResults,
  clearSelectedMovie,
} = movieSlice.actions;

export default movieSlice.reducer;