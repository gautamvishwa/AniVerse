import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchAnimeSeries } from "../features/movies/movieThunks";

import MovieGrid from "../components/MovieGrid";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function Anime() {
  const dispatch = useDispatch();

  const { animeSeries, animeLoading, animeError } = useSelector(
    (state) => state.movies
  );

  useEffect(() => {
    dispatch(fetchAnimeSeries());
  }, [dispatch]);

  return (
    <div className="main-content page-content">

      <section className="page-heading">
        <span className="section-label">JAPANESE ANIMATION</span>
        <h1>Anime Collection</h1>
        <p>Discover your favourite anime series and stories.</p>
      </section>

      {animeLoading ? (
        <Loader message="Loading anime collection..." />
      ) : animeError ? (
        <ErrorMessage
          message={String(animeError)}
          onRetry={() => dispatch(fetchAnimeSeries())}
        />
      ) : (
        <>
          <div className="section-heading">
            <h2>Popular Anime</h2>
            <span className="section-count">
              {animeSeries.length} Titles
            </span>
          </div>

          <MovieGrid items={animeSeries} type="tv" />
        </>
      )}

    </div>
  );
}

export default Anime;