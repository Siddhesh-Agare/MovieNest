import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import MovieGrid from '../components/MovieGrid';

const Favourites = () => {

    const movies = useSelector((state)=>state.favourites.movies);


  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-bold">Favourites</h1>

        {movies.length > 0 ? (
          <MovieGrid movies={movies} layout="grid" />
        ) : (
          <div className="rounded-xl border border-slate-800 bg-[#131925] p-6">
            <p className="text-slate-300">You haven’t saved any movies yet.</p>
            <Link to="/movies/explore" className="mt-3 inline-block text-red-400 underline">
              Explore Movies
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Favourites
