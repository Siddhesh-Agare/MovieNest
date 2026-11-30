import { useEffect, useState } from "react";
import MovieHero from "./MovieHero";

const MovieHeroCarousel = ({ movies }) => {
  const [index, setIndex] = useState(0);
  

  const featuredMovies = movies
    .filter((movie) => movie.backdrop_path)
    .slice(0, 5);

    const slideCount = featuredMovies.length;

const scrollHandler = () => {
  setIndex((current) => (current + 1) % slideCount);
};


  useEffect(() => {
  if (slideCount < 2) return;

  const timerId = setTimeout(() => {
    setIndex((current) => (current + 1) % slideCount);
}, 5000);

  return () => clearTimeout(timerId);
}, [index, slideCount]);

if (slideCount === 0) return null;

const activeMovie = featuredMovies[index % slideCount];


  return (
    <div className="relative">
      <MovieHero movie={activeMovie} />

      {featuredMovies.length > 1 && (
        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between sm:inset-x-10 sm:bottom-6">
          <span className="text-sm font-medium tabular-nums text-slate-200">
            {(index % featuredMovies.length) + 1} / {featuredMovies.length}
          </span>

          <button
            type="button"
            onClick={scrollHandler}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MovieHeroCarousel;