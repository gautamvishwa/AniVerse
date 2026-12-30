import { useDispatch, useSelector } from "react-redux";

import {
  clearWatchlist,
} from "../features/watchlist/watchlistSlice";

import MovieGrid from "../components/MovieGrid";
import EmptyState from "../components/EmptyState";

import { Trash2 } from "lucide-react";

function Watchlist() {
  const dispatch = useDispatch();

  const items = useSelector(
    (state) => state.watchlist.items
  );

  const handleClear = () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear your watchlist?"
    );

    if (confirmed) {
      dispatch(clearWatchlist());
    }
  };

  return (
    <div className="main-content page-content">

      <section className="page-heading">
        <span className="section-label">YOUR COLLECTION</span>
        <h1>My Watchlist</h1>
        <p>Keep your favourite anime and movies in one place.</p>
      </section>

      <div className="section-heading">
        <h2>Saved Content</h2>

        {items.length > 0 && (
          <button
            className="clear-watchlist-btn"
            onClick={handleClear}
          >
            <Trash2 size={15} />
            Clear All
          </button>
        )}
      </div>

      {items.length > 0 ? (
        <MovieGrid items={items} />
      ) : (
        <EmptyState
          title="Your watchlist is empty"
          message="Visit Anime or Movies and add your favourites."
        />
      )}

    </div>
  );
}

export default Watchlist;