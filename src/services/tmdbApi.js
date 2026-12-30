import axios from "axios";

const tmdbApi = axios.create({
  baseURL: "https://api.tmdb.org/3",
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: "en-US",
  },
  timeout: 15000,
});

export const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/w500";

export const BACKDROP_BASE_URL =
  "https://image.tmdb.org/t/p/original";

export default tmdbApi;