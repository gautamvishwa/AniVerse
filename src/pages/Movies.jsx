import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchPopularMovies } from "../features/movies/movieThunks";

import MovieGrid from "../components/MovieGrid";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function Movies() {
  const dispatch = useDispatch();

  const {
    popularMovies,
    loading,
    error,
  } = useSelector((state) => state.movies);

  useEffect(() => {
    if (popularMovies.length === 0) {
      dispatch(fetchPopularMovies());
    }
  }, [dispatch, popularMovies.length]);

  return (
    <div className="main-content page-content">

      <section className="page-heading">
        <span className="section-label">
          CINEMATIC COLLECTION
        </span>

        <h1>Explore Movies</h1>

        <p>
          Discover popular movies from around the world.
        </p>
      </section>

      {loading ? (
        <Loader message="Loading popular movies..." />
      ) : error ? (
        <ErrorMessage
          message={String(error)}
          onRetry={() => dispatch(fetchPopularMovies())}
        />
      ) : (
        <>
          <div className="section-heading">
            <h2>Popular Movies</h2>

            <span className="section-count">
              {popularMovies.length} Movies
            </span>
          </div>

          <MovieGrid
            items={popularMovies}
            type="movie"
          />
        </>
      )}

    </div>
  );
}

export default Movies;