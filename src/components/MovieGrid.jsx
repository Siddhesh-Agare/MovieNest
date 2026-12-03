import { useRef } from "react";
import MovieCard from "./MovieCard";
import CastCard from "./CastCard";

const MovieGrid = ({ movies = [], showArrows = false, layout = "row"}) => {
  const rowRef = useRef(null);

  const scrollMovies = (direction) => {
    const row = rowRef.current;
    if (!row) return;

    row.scrollBy({ left: direction * row.clientWidth });
  };

  const arrowClass =
    "grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-[#131925] text-xl text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500";

    

    if (layout === "grid") {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} fluid />
      ))}
    </div>
  );
}

  return (
    <div className="relative min-w-0">
      {showArrows && movies.length > 1 && (
        <div className="mb-3 flex justify-end gap-2">
          <button
            type="button"
            aria-label="Scroll movies left"
            onClick={() => scrollMovies(-1)}
            className={arrowClass}
          >
            <span aria-hidden="true">←</span>
          </button>

          <button
            type="button"
            aria-label="Scroll movies right"
            onClick={() => scrollMovies(1)}
            className={arrowClass}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}

      <div
        ref={rowRef}
        className={`flex snap-x snap-proximity gap-3 overflow-x-auto px-1 pb-3 pt-1 motion-safe:scroll-smooth sm:gap-5 ${
          showArrows ? "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : ""
        }`}
      >
        {movies.map((movie) => (
          <div key={movie.id} className="shrink-0 snap-start">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;