import { Link } from "react-router-dom";
import { getBackdropUrl } from "../utils/constants";

const MovieHero = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="relative isolate flex min-h-[400px] items-end overflow-hidden rounded-2xl bg-slate-950 text-white sm:min-h-[480px]">
      <img
        src={getBackdropUrl(movie.backdrop_path)}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/10"
      />

      <div className="w-full max-w-2xl px-5 pb-20 pt-24 sm:px-10 sm:pb-24">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {movie.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          {movie.rating != null && (
            <span className="rounded-md bg-amber-300 px-2.5 py-1 font-semibold text-slate-950">
              ★ {movie.rating}
            </span>
          )}

          {movie.year && (
            <span className="text-slate-200">{movie.year}</span>
          )}
        </div>

        {movie.overview && (
          <p className="mt-4 line-clamp-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {movie.overview}
          </p>
        )}
      </div>
    </Link>
  );
};

export default MovieHero;