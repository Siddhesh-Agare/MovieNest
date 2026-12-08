import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMovieTrailer, getPopularMovies } from "../api/movieApi";
import { getPosterUrl } from "../utils/constants";

const Reels = ()=> { 
  const [reels, setReels] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [pageInfo, setPageInfo] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    setStatus("loading");

    async function loadReels() {
      try {
        const { results, total_pages } = await getPopularMovies(page);
        if (!active) return;

        const candidates = await Promise.allSettled(
          results.map(async (movie) => {
            const trailer = await getMovieTrailer(movie.id);
            return trailer?.key ? { movie, trailer } : null;
          })
        );

        if (!active) return;

        if (
          candidates.length > 0 &&
          candidates.every((result) => result.status === "rejected")
        ) {
          setStatus("error");
          return;
        }

        setReels((previous) => {
          const seen = new Set(previous.map(({ movie }) => movie.id));
          const next = [...previous];

          for (const result of candidates) {
            if (result.status !== "fulfilled" || !result.value) continue;

            const reel = result.value;
            if (seen.has(reel.movie.id)) continue;

            next.push(reel);
            seen.add(reel.movie.id);
          }

          return next;
        });

        setPageInfo({ loadedPage: page, totalPages: total_pages });
        setStatus("success");
      } catch {
        if (active) setStatus("error");
      }
    }

    loadReels();

    return () => {
      active = false;
    };
  }, [page, retryCount]);

  useEffect(() => {
    if (status !== "success" || pageInfo?.loadedPage !== page) return;

    const nearEnd = activeIndex >= reels.length - 2;

    if (nearEnd && page < pageInfo.totalPages) {
      setPage(page + 1);
    }
  }, [activeIndex, reels.length, page, pageInfo, status]);

  function handleScroll(event) {
    const { scrollTop, clientHeight } = event.currentTarget;
    if (!clientHeight) return;

    const index = Math.round(scrollTop / clientHeight);
    setActiveIndex(Math.max(0, Math.min(index, reels.length - 1)));
  }

  const hasMorePages = pageInfo && page < pageInfo.totalPages;

  return (
    <main className="bg-[#0b0f19] text-white">
      <div className="mx-auto flex h-[calc(100dvh-4rem)] max-w-md flex-col px-3 sm:px-4">
        <h1 className="shrink-0 py-3 text-xl font-bold">Trailer Reels</h1>

        {reels.length > 0 ? (
          <div
            role="region"
            aria-label="Trailer feed"
            tabIndex={0}
            onScroll={handleScroll}
            className="min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-y-contain [scrollbar-width:none] focus-visible:outline focus-visible:outline-red-400 [&::-webkit-scrollbar]:hidden"
          >
            {reels.map(({ movie, trailer }, index) => (
              <article
                key={movie.id}
                className="relative isolate flex h-full snap-start flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-slate-950 p-4"
              >
                {movie.poster_path && (
                  <img
                    src={getPosterUrl(movie.poster_path)}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 -z-20 h-full w-full object-cover"
                  />
                )}

                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-black/40" />

                <span className="self-end rounded-full bg-black/65 px-3 py-1 text-xs tabular-nums">
                  {index + 1}
                </span>

                <div className="aspect-video min-h-[200px] w-full shrink-0 overflow-hidden rounded-xl bg-black">
                  {activeIndex === index && (
                    <iframe
                      src={`https://www.youtube.com/embed/${encodeURIComponent(trailer.key)}?autoplay=1&playsinline=1`}
                      title={`${movie.title} trailer`}
                      className="block h-full w-full"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>

                <div>
                  <h2 className="line-clamp-2 text-2xl font-bold">
                    {movie.title}
                  </h2>

                  <Link
                    to={`/movie/${movie.id}`}
                    state={{ from: "/movies/reels" }}
                    className="mt-3 inline-flex rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-700"
                  >
                    View Details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid min-h-0 flex-1 place-items-center px-4 text-center text-sm text-slate-300">
            {status === "error" ? (
              <p role="alert">Couldn’t load trailers.</p>
            ) : status === "success" && !hasMorePages ? (
              <p role="status">No trailers found.</p>
            ) : (
              <p role="status">Loading trailers…</p>
            )}
          </div>
        )}

        <div className="flex h-10 shrink-0 items-center justify-center text-xs text-slate-300">
          {status === "error" && (
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="rounded px-3 py-1 font-semibold text-red-300 hover:bg-white/10"
            >
              Try Again
            </button>
          )}

          {reels.length > 0 && status === "loading" && (
            <p role="status">Loading more trailers…</p>
          )}

          {reels.length > 0 &&
            status === "success" &&
            activeIndex === reels.length - 1 && (
              <p>{hasMorePages ? "Loading more trailers…" : "You’re all caught up."}</p>
            )}
        </div>
      </div>
    </main>
  );
}

export default Reels;