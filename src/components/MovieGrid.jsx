import MovieCard from "./MovieCard";

const MovieGrid = ({ movies = [] }) => {
  return (
    <div className="flex snap-x snap-proximity gap-3 overflow-x-auto px-1 pb-3 pt-1 sm:gap-5">
      {movies.map((movie) => (
        <div key={movie.id} className="shrink-0 snap-start">
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  );
};

export default MovieGrid;