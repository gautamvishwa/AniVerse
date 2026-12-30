import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchPopularMovies,
  fetchAnimeSeries,
} from "../features/movies/movieThunks";

import {
  BACKDROP_BASE_URL,
} from "../services/tmdbApi";

import MovieGrid from "../components/MovieGrid";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const dispatch = useDispatch();

  const {
    popularMovies,
    animeSeries,
    loading,
    animeLoading,
    error,
    animeError,
  } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchPopularMovies());
    dispatch(fetchAnimeSeries());
  }, [dispatch]);

  const featured = animeSeries[0] || popularMovies[0];

  const heroStyle = featured?.backdrop_path
    ? {
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(10, 8, 20, 0.98),
            rgba(10, 8, 20, 0.55),
            rgba(10, 8, 20, 0.2)
          ),
          url("${BACKDROP_BASE_URL}${featured.backdrop_path}")
        `,
      }
    : {};

  return (
    <>
      <section className="hero" style={heroStyle}>
        <div className="hero-content">

          <span className="hero-label">
            WELCOME TO ANIVERSE
          </span>

          <h1>
            Discover Your
            <span> Anime Universe.</span>
          </h1>

          <p>
            Explore amazing anime series, legendary movies
            and unforgettable stories. Your next adventure
            starts here.
          </p>

          <div className="hero-buttons">
            <Link to="/anime" className="primary-btn">
              Explore Anime
            </Link>

            <Link to="/movies" className="secondary-btn">
              Browse Movies
            </Link>
          </div>

        </div>

        <div className="hero-indicator">
          DISCOVER · EXPLORE · ENJOY
        </div>
      </section>

      <div className="main-content">

        <section className="content-section">
          <div className="section-heading">
            <div>
              <span className="section-label">
                JAPANESE ANIMATION
              </span>
              <h2>Explore Anime</h2>
              <p>Discover popular Japanese anime series.</p>
            </div>

            <Link to="/anime" className="section-count">
              View All →
            </Link>
          </div>

          {animeLoading ? (
            <Loader message="Loading anime..." />
          ) : animeError ? (
            <ErrorMessage message={String(animeError)} />
          ) : (
            <MovieGrid items={animeSeries.slice(0, 10)} type="tv" />
          )}
        </section>

        <section className="content-section">
          <div className="section-heading">
            <div>
              <span className="section-label">
                CINEMATIC COLLECTION
              </span>
              <h2>Popular Movies</h2>
              <p>Explore popular movies from around the world.</p>
            </div>

            <Link to="/movies" className="section-count">
              View All →
            </Link>
          </div>

          {loading ? (
            <Loader message="Loading movies..." />
          ) : error ? (
            <ErrorMessage message={String(error)} />
          ) : (
            <MovieGrid items={popularMovies.slice(0, 10)} type="movie" />
          )}
        </section>

      </div>
    </>
  );
}

export default Home;