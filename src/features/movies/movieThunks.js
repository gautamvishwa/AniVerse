import { createAsyncThunk } from "@reduxjs/toolkit";
import tmdbApi from "../../services/tmdbApi";

// Popular movies
export const fetchPopularMovies = createAsyncThunk(
  "movies/fetchPopularMovies",
  async (_, { rejectWithValue }) => {
    try {
      const response = await tmdbApi.get("/movie/popular");
      return response.data.results;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.status_message ||
        error.message ||
        "Unable to fetch movies"
      );
    }
  },
  {
    condition: (_, { getState }) => {
      const state = getState().movies;
      return !state.loading && state.popularMovies.length === 0;
    },
  }
);

// Japanese anime series
export const fetchAnimeSeries = createAsyncThunk(
  "movies/fetchAnimeSeries",
  async (_, { rejectWithValue }) => {
    try {
      const response = await tmdbApi.get("/discover/tv", {
        params: {
          with_genres: 16,
          with_original_language: "ja",
          sort_by: "popularity.desc",
          page: 1,
        },
      });

      return response.data.results;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.status_message ||
        error.message ||
        "Unable to fetch anime"
      );
    }
  },
  {
    condition: (_, { getState }) => {
      const state = getState().movies;
      return !state.animeLoading && state.animeSeries.length === 0;
    },
  }
);

// Search movies and TV shows
export const searchMovies = createAsyncThunk(
  "movies/searchMovies",
  async (query, { rejectWithValue }) => {
    try {
      const response = await tmdbApi.get("/search/multi", {
        params: {
          query,
          include_adult: false,
          page: 1,
        },
      });

      return response.data.results.filter(
        (item) =>
          item.media_type === "movie" ||
          item.media_type === "tv"
      );
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.status_message ||
        error.message ||
        "Search failed"
      );
    }
  }
);

// Details by dynamic type and ID
export const fetchMovieDetails = createAsyncThunk(
  "movies/fetchMovieDetails",
  async ({ id, type }, { rejectWithValue }) => {
    try {
      const response = await tmdbApi.get(`/${type}/${id}`);

      return {
        ...response.data,
        media_type: type,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.status_message ||
        error.message ||
        "Unable to fetch details"
      );
    }
  }
);