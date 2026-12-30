import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Bookmark, BookmarkCheck } from "lucide-react";

import {
  addToWatchlist,
  removeFromWatchlist,
} from "../features/watchlist/watchlistSlice";

import { IMAGE_BASE_URL } from "../services/tmdbApi";

function MovieCard({ item, type }) {
  const dispatch = useDispatch();

  const mediaType =
    item.media_type || type || "movie";

  const savedItems = useSelector(
    (state) => state.watchlist.items
  );

  const isSaved = savedItems.some(
    (saved) =>
      saved.id === item.id &&
      saved.media_type === mediaType
  );

  const title = item.title || item.name || "Untitled";

  const handleWatchlist = () => {
    if (isSaved) {
      dispatch(
        removeFromWatchlist({
          id: item.id,
          media_type: mediaType,
        })
      );
    } else {
      dispatch(
        addToWatchlist({
          ...item,
          media_type: mediaType,
        })
      );
    }
  };

  return (
    <article className="movie-card">

      <Link
        to={`/details/${mediaType}/${item.id}`}
        className="movie-card-link"
      >
        <div className="movie-poster">
          {item.poster_path ? (
            <img
              src={`${IMAGE_BASE_URL}${item.poster_path}`}
              alt={title}
              loading="lazy"
            />
          ) : (
            <div className="no-poster">
              Poster unavailable
            </div>
          )}

          <span className="media-badge">
            {mediaType === "tv" ? "SERIES" : "MOVIE"}
          </span>
        </div>

        <div className="movie-info">
          <h3>{title}</h3>

          <div className="movie-meta">
            <span>
              {(item.release_date || item.first_air_date || "")
                .slice(0, 4) || "N/A"}
            </span>

            <span>
              ★ {Number(item.vote_average || 0).toFixed(1)}
            </span>
          </div>
        </div>
      </Link>

      <button
        className={`watchlist-btn ${isSaved ? "saved" : ""}`}
        onClick={handleWatchlist}
        aria-label={isSaved ? "Remove from watchlist" : "Add to watchlist"}
        title={isSaved ? "Remove from watchlist" : "Add to watchlist"}
      >
        {isSaved ? (
          <BookmarkCheck size={17} />
        ) : (
          <Bookmark size={17} />
        )}
        <span>{isSaved ? "Saved" : "Watchlist"}</span>
      </button>

    </article>
  );
}

export default MovieCard;