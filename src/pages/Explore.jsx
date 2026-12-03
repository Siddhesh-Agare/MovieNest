import { useEffect, useState } from "react";
import { searchMovies } from "../api/movieApi";
import MovieGrid from "../components/MovieGrid";


const Explore = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState("idle");

  const title = query.trim();

  useEffect(() => {
    if (!title) {
      setMovies([]);
      setStatus("idle");
      return;
    }

    let active = true;
    setStatus("loading");

    async function loadMovies() {
      try {
        const results = await searchMovies(title);

        if (active) {
          setMovies(results);
          setStatus("success");
        }
      } catch {
        if (active) setStatus("error");
      }
    }

    loadMovies();

    return () => {
      active = false;
    };
  }, [title]);

  return (
  <div className="min-h-screen bg-[#0b0f19] text-white">
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Explore Movies
      </h1>

      <div className="mt-6 max-w-2xl">
        <label
          htmlFor="movie-search"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          Search by movie title
        </label>

        <input
          id="movie-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="e.g. Interstellar"
          className="w-full rounded-xl border border-slate-700 bg-[#131925] px-4 py-3.5 text-white placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
        />
      </div>

      <div className="mt-8">
        {status === "loading" && (
          <p role="status" className="text-sm text-slate-300">
            Searching movies…
          </p>
        )}

        {status === "error" && (
          <p
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
          >
            Couldn’t load movies. Change the search text to try again.
          </p>
        )}

        {status === "success" && movies.length === 0 && (
          <p
            role="status"
            className="rounded-xl border border-slate-800 bg-[#131925] px-4 py-8 text-center text-slate-300"
          >
            No movies found for “{title}”. Try another title.
          </p>
        )}

        {status === "success" && movies.length > 0 && (
          <section aria-labelledby="search-results-heading">
            <h2
              id="search-results-heading"
              className="mb-5 border-l-4 border-red-500 pl-3 text-xl font-semibold"
            >
              Search Results
            </h2>

            <MovieGrid movies={movies} layout="grid" />
          </section>
        )}
      </div>
    </div>
  </div>
);
}

export default Explore
