import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getMoviesByGenre, getMoviesByLanguage } from "../api/movieApi";
import MovieGrid from "../components/MovieGrid";

const BrowseLanguage = () => {
  const [searchParams] = useSearchParams();
  const language = searchParams.get("language");
  const genre = searchParams.get("genre");

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!language && !genre) return;

    async function fetchMoviesByLanguage() {
      setLoading(true);

      try {
        const response = genre
        ? await getMoviesByGenre(genre, page)
        : await getMoviesByLanguage(language, page);

        console.log(response);
        

        setMovies(response);
      } catch (error) {
        console.error("Could not load movies:", error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }

    fetchMoviesByLanguage();
  }, [language, page]);

  

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
  <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
    <h1 className="mb-6 border-l-4 border-red-500 pl-4 text-2xl font-bold tracking-tight sm:mb-8 sm:text-3xl">
      Browse by {genre ? "Genre" : "Language"}
    </h1>

    <div aria-busy={loading}>
      {loading ? (
        <div
          role="status"
          className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-[#131925] px-4 text-sm text-slate-300"
        >
          <span
            aria-hidden="true"
            className="h-5 w-5 rounded-full border-2 border-slate-600 border-t-red-400 motion-safe:animate-spin"
          />
          Loading movies…
        </div>
      ) : movies.length > 0 ? (
        <MovieGrid movies={movies} layout="grid" />
      ) : (
        <p
          role="status"
          className="grid min-h-64 place-items-center rounded-2xl border border-slate-800 bg-[#131925] px-4 text-center text-sm text-slate-300"
        >
          No movies to display on this page.
        </p>
      )}
    </div>

    <nav
      aria-label="Movie pages"
      className="mt-8 flex items-center justify-center gap-2 border-t border-slate-800 pt-5 sm:gap-4"
    >
      <button
        type="button"
        disabled={loading || page === 1}
        onClick={() => setPage((current) => current - 1)}
        className="min-h-11 rounded-lg border border-slate-700 bg-[#131925] px-3 text-sm font-semibold transition-colors enabled:hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-red-400 disabled:opacity-40 sm:px-5"
      >
        <span aria-hidden="true">← </span>Previous
      </button>

      <span
        aria-live="polite"
        className="shrink-0 rounded-lg bg-slate-800/70 px-3 py-2 text-sm tabular-nums text-slate-200"
      >
        Page {page}
      </span>

      <button
        type="button"
        disabled={loading || movies.length === 0}
        onClick={() => setPage((current) => current + 1)}
        className="min-h-11 rounded-lg bg-red-600 px-3 text-sm font-semibold transition-colors enabled:hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-400 disabled:opacity-40 sm:px-5"
      >
        Next <span aria-hidden="true">→</span>
      </button>
    </nav>
  </div>
</div>
  );
};

export default BrowseLanguage;