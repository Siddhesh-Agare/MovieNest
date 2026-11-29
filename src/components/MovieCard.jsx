import React from 'react';
import { getPosterUrl } from '../utils/constants';

const MovieCard = ({ movie }) => {
  if (!movie) return null;

  return (
    <div
      data-id={movie.id}
      className="w-64 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 text-white shadow-md"
    >
      <img
        src={getPosterUrl(movie.poster_path)}
        alt={movie.title}
        className="w-full h-96 object-cover"
      />

      <div className="p-3.5 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm">{movie.title}</h3>
          <span className="text-xs text-amber-400 shrink-0">★ {movie.rating}</span>
        </div>

        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>{movie.year}</span>
          <span className="uppercase">{movie.language}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;