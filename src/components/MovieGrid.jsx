import MovieCard from "./MovieCard";
import EmptyState from "./EmptyState";

function MovieGrid({ items = [], type }) {
  if (!items.length) {
    return (
      <EmptyState
        title="No content found"
        message="Please try again later."
      />
    );
  }

  return (
    <div className="movie-grid">
      {items.map((item) => (
        <MovieCard
          key={`${item.media_type || type}-${item.id}`}
          item={item}
          type={type}
        />
      ))}
    </div>
  );
}

export default MovieGrid;