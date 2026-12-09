import React from 'react'
import { Link } from "react-router-dom";
import { useRef } from "react";

const GenreGrid = () => {


const genres = [
  { id: 28, name: "Action", theme: "from-red-800" },
  { id: 35, name: "Comedy", theme: "from-amber-800" },
  { id: 27, name: "Horror", theme: "from-purple-800" },
  { id: 53, name: "Thriller", theme: "from-teal-800" },
  { id: 878, name: "Sci-Fi", theme: "from-blue-800" },
  { id: 12, name: "Adventure", theme: "from-orange-800" },
  { id: 16, name: "Animation", theme: "from-pink-800" },
  { id: 80, name: "Crime", theme: "from-zinc-700" },
  { id: 99, name: "Documentary", theme: "from-cyan-800" },
  { id: 18, name: "Drama", theme: "from-indigo-800" },
  { id: 10751, name: "Family", theme: "from-green-800" },
  { id: 14, name: "Fantasy", theme: "from-violet-800" },
  { id: 36, name: "History", theme: "from-yellow-800" },
  { id: 10402, name: "Music", theme: "from-fuchsia-800" },
  { id: 9648, name: "Mystery", theme: "from-slate-700" },
  { id: 10749, name: "Romance", theme: "from-rose-800" },
  { id: 10770, name: "TV Movie", theme: "from-sky-800" },
  { id: 10752, name: "War", theme: "from-emerald-800" },
  { id: 37, name: "Western", theme: "from-stone-700" },
];

    const rowRef = useRef(null);
    
      const scrollMovies = (direction) => {
        const row = rowRef.current;
        if (!row) return;
    
        row.scrollBy({ left: direction * row.clientWidth });
      };
    
      const arrowClass =
        "grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-[#131925] text-xl text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500";
  return (
  <section className="min-w-0" aria-labelledby="genre-heading">
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2
        id="genre-heading"
        className="border-l-4 border-red-500 pl-3 text-xl font-bold sm:text-2xl"
      >
        Browse by Genre
      </h2>

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          aria-label="Scroll genres left"
          aria-controls="genre-row"
          onClick={() => scrollMovies(-1)}
          className={arrowClass}
        >
          <span aria-hidden="true">←</span>
        </button>

        <button
          type="button"
          aria-label="Scroll genres right"
          aria-controls="genre-row"
          onClick={() => scrollMovies(1)}
          className={arrowClass}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>

    <ul
      id="genre-row"
      ref={rowRef}
      className="flex snap-x snap-proximity gap-3 overflow-x-auto px-1 pb-3 pt-1 [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
    >
      {genres.map((genre) => (
        <li
          key={genre.id}
          className="w-[calc(40%_-_0.6rem)] min-w-0 shrink-0 snap-start sm:w-48"
        >
          <Link
            to={`/movies/browse?genre=${genre.id}`}
            className={`flex h-24 w-full items-center break-words rounded-xl border border-white/10 bg-gradient-to-br to-[#131925] px-4 font-bold text-white hover:border-white/40 focus-visible:ring-2 focus-visible:ring-white/70 ${genre.theme}`}
          >
            {genre.name}
          </Link>
        </li>
      ))}
    </ul>
  </section>
);
  
}

export default GenreGrid
