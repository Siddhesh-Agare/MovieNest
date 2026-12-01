import { useEffect, useState } from "react";
import {
  discoverMovies,
  getMovieGenres,
  searchMovies,
} from "../api/movieApi";
import MovieGrid from "../components/MovieGrid";

const currentYear = new Date().getFullYear();
const years = Array.from(
  { length: currentYear - 1899 },
  (_, index) => currentYear - index
);

export default function Explore() {
  const [mode, setMode] = useState("search");
  const [query, setQuery] = useState("");
  const [genreId, setGenreId] = useState("");
  const [year, setYear] = useState("");

  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState(false);
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState("idle");

  const searchTerm = query.trim();

  
  useEffect(() => {
    let ignore = false;

    getMovieGenres()
      .then((data) => {
        if (!ignore) setGenres(data);
      })
      .catch(() => {
        if (!ignore) setGenreError(true);
      });

    return () => {
      ignore = true;
    };
  }, []);

  
  useEffect(() => {
    setMovies([]);

    if (mode === "search" && !searchTerm) {
      setStatus("idle");
      return;
    }

    let ignore = false;
    setStatus("loading");

    async function loadMovies() {
      try {
        const results =
          mode === "search"
            ? await searchMovies(searchTerm)
            : await discoverMovies({ genreId, year });

        if (ignore) return;

        setMovies(
          results.map((movie) => ({
            ...movie,
            rating: movie.rating ?? movie.vote_average?.toFixed(1),
            year: movie.year ?? movie.release_date?.slice(0, 4),
            language: movie.language ?? movie.original_language,
          }))
        );
        setStatus("success");
      } catch {
        if (!ignore) setStatus("error");
      }
    }

    let timer;

    if (mode === "search") {
      timer = setTimeout(loadMovies, 350);
    } else {
      loadMovies();
    }

    return () => {
      clearTimeout(timer);
      ignore = true;
    };
  }, [mode, searchTerm, genreId, year]);

  const controlClass =
    "rounded-xl border border-slate-700 bg-[#131925] px-4 py-3 text-white";

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">Explore Movies</h1>

        <div className="flex gap-2" role="group" aria-label="Explore mode">
          <button
            type="button"
            aria-pressed={mode === "search"}
            onClick={() => setMode("search")}
            className={`rounded-lg px-4 py-2 ${
              mode === "search" ? "bg-red-600" : "bg-slate-800"
            }`}
          >
            Search
          </button>

          <button
            type="button"
            aria-pressed={mode === "browse"}
            onClick={() => setMode("browse")}
            className={`rounded-lg px-4 py-2 ${
              mode === "browse" ? "bg-red-600" : "bg-slate-800"
            }`}
          >
            Browse
          </button>
        </div>

        {mode === "search" ? (
          <label className="block max-w-xl">
            <span className="sr-only">Movie title</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by movie title"
              className={`${controlClass} w-full`}
            />
          </label>
        ) : (
          <div className="flex flex-wrap gap-4">
            <label className="grid gap-2 text-sm">
              Genre
              <select
                value={genreId}
                onChange={(event) => setGenreId(event.target.value)}
                className={controlClass}
              >
                <option value="">All Genres</option>
                {genres.map((genre) => (
                  <option key={genre.id} value={genre.id}>
                    {genre.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm">
              Release Year
              <select
                value={year}
                onChange={(event) => setYear(event.target.value)}
                className={controlClass}
              >
                <option value="">All Years</option>
                {years.map((optionYear) => (
                  <option key={optionYear} value={optionYear}>
                    {optionYear}
                  </option>
                ))}
              </select>
            </label>

            {genreError && (
              <p role="alert" className="w-full text-sm text-red-300">
                Couldn’t load genres. You can still browse by year.
              </p>
            )}
          </div>
        )}

        {status === "idle" && <p>Type a movie title to start searching.</p>}
        {status === "loading" && <p role="status">Loading movies…</p>}
        {status === "error" && <p role="alert">Couldn’t load movies.</p>}
        {status === "success" && (
          movies.length > 0
            ? <MovieGrid movies={movies} layout="grid" />
            : <p role="status">No movies found.</p>
        )}
      </div>
    </div>
  );
}