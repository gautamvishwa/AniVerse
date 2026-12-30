import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { searchMovies } from "../features/movies/movieThunks";

import MovieGrid from "../components/MovieGrid";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function SearchResults() {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q")?.trim() || "";

  const dispatch = useDispatch();

  const {
    searchResults,
    searchLoading,
    searchError,
  } = useSelector((state) => state.movies);

  useEffect(() => {
    if (query) {
      dispatch(searchMovies(query));
    }
  }, [dispatch, query]);

  return (
    <div className="main-content page-content">

      <section className="page-heading">
        <span className="section-label">DISCOVER CONTENT</span>
        <h1>Search Results</h1>
        <p>
          Results for: <strong>{query || "No search query"}</strong>
        </p>
      </section>

      {!query ? (
        <EmptyState
          title="Enter a search term"
          message="Use the search bar to find anime, movies and series."
        />
      ) : searchLoading ? (
        <Loader message={`Searching for ${query}...`} />
      ) : searchError ? (
        <ErrorMessage message={String(searchError)} />
      ) : searchResults.length > 0 ? (
        <>
          <div className="section-heading">
            <h2>Found Content</h2>
            <span className="section-count">
              {searchResults.length} Results
            </span>
          </div>

          <MovieGrid items={searchResults} />
        </>
      ) : (
        <EmptyState
          title="No results found"
          message="Try a different anime or movie name."
        />
      )}

    </div>
  );
}

export default SearchResults;