import { Link, useLocation } from "react-router-dom";
import { getPosterUrl } from "../utils/constants";

const MovieCard = ({ movie, fluid = false }) => {

  const {pathname , search} = useLocation();


  if (!movie) return null;

  return (
    <Link
  to={`/movie/${movie.id}`}
  state={{ from: pathname + search }}
  data-id={movie.id}
  className={`group block shrink-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 text-white transition-colors hover:border-slate-500 ${
    fluid ? "w-full min-w-0" : "w-28 sm:w-36 lg:w-48"
  }`}
>
      <div className="relative aspect-[2/3] overflow-hidden bg-slate-800">
        {movie.poster_path ? (
          <img
            src={getPosterUrl(movie.poster_path)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center px-3 text-center text-sm text-slate-300">
            Poster unavailable
          </div>
        )}

        {movie.rating != null && (
          <span className="absolute right-2 top-2 rounded-md bg-amber-300 px-2 py-1 text-xs font-semibold text-slate-950">
            <span aria-hidden="true">★ </span>
            <span className="sr-only">Rating </span>
            {movie.rating}
          </span>
        )}
      </div>

      <div className="p-3">
        <h3 className="truncate text-sm font-semibold" title={movie.title}>
          {movie.title}
        </h3>

        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-slate-400">
          <span>{movie.year}</span>
          <span className="uppercase">{movie.language}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;