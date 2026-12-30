import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchMovieDetails,
} from "../features/movies/movieThunks";

import {
  addToWatchlist,
  removeFromWatchlist,
} from "../features/watchlist/watchlistSlice";

import {
  IMAGE_BASE_URL,
  BACKDROP_BASE_URL,
} from "../services/tmdbApi";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import {
  Bookmark,
  BookmarkCheck,
  ArrowLeft,
  Star,
} from "lucide-react";

function MovieDetails() {
  const { type, id } = useParams();

  const mediaType = type === "tv" ? "tv" : "movie";

  const dispatch = useDispatch();

  const {
    selectedMovie,
    detailsLoading,
    detailsError,
  } = useSelector((state) => state.movies);

  const watchlist = useSelector(
    (state) => state.watchlist.items
  );

  useEffect(() => {
    if (type !== "movie" && type !== "tv") return;

    dispatch(
      fetchMovieDetails({
        id,
        type: mediaType,
      })
    );
  }, [dispatch, id, mediaType, type]);

  if (type !== "movie" && type !== "tv") {
    return (
      <div className="main-content">
        <ErrorMessage message="Invalid content type." />
      </div>
    );
  }

  if (detailsLoading || !selectedMovie) {
    return <Loader message="Loading details..." />;
  }

  if (detailsError) {
    return (
      <div className="main-content">
        <ErrorMessage message={String(detailsError)} />
      </div>
    );
  }

  const movie = selectedMovie;

  const isSaved = watchlist.some(
    (item) =>
      item.id === movie.id &&
      item.media_type === mediaType
  );

  const handleWatchlist = () => {
    if (isSaved) {
      dispatch(
        removeFromWatchlist({
          id: movie.id,
          media_type: mediaType,
        })
      );
    } else {
      dispatch(
        addToWatchlist({
          ...movie,
          media_type: mediaType,
        })
      );
    }
  };

  const title = movie.title || movie.name;

  const releaseDate =
    movie.release_date || movie.first_air_date;

  return (
    <div className="details-page">

      <section
        className="details-hero"
        style={{
          backgroundImage: movie.backdrop_path
            ? `linear-gradient(90deg, #0b0914 10%, rgba(11,9,20,.82), rgba(11,9,20,.35)), url(${BACKDROP_BASE_URL}${movie.backdrop_path})`
            : "none",
        }}
      >

        <div className="details-content">

          <Link to="/" className="back-link">
            <ArrowLeft size={17} /> Back to Home
          </Link>

          <div className="details-layout">

            {movie.poster_path && (
              <img
                className="details-poster"
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={title}
              />
            )}

            <div className="details-information">

              <span className="section-label">
                {mediaType === "tv" ? "ANIME / TV SERIES" : "MOVIE"}
              </span>

              <h1>{title}</h1>

              <div className="details-meta">
                <span>{releaseDate || "Release date unavailable"}</span>

                <span>
                  <Star size={15} fill="currentColor" />
                  {Number(movie.vote_average || 0).toFixed(1)}/10
                </span>
              </div>

              {movie.genres?.length > 0 && (
                <div className="genre-list">
                  {movie.genres.map((genre) => (
                    <span key={genre.id}>{genre.name}</span>
                  ))}
                </div>
              )}

              <h3>Overview</h3>

              <p className="details-overview">
                {movie.overview || "No description available."}
              </p>

              {movie.runtime > 0 && (
                <p className="details-extra">
                  Runtime: {movie.runtime} minutes
                </p>
              )}

              <button
                className="primary-btn details-watchlist-btn"
                onClick={handleWatchlist}
              >
                {isSaved ? (
                  <><BookmarkCheck size={17} /> Saved to Watchlist</>
                ) : (
                  <><Bookmark size={17} /> Add to Watchlist</>
                )}
              </button>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default MovieDetails;