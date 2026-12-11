import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
     <footer className="border-t border-white/10 bg-[#0b0f19] text-white">
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="w-fit text-xl font-bold tracking-tight">
          Movie<span className="text-red-400">Nest</span>
        </Link>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300"
        >
          <Link to="/" className="py-2 hover:text-white">
            Home
          </Link>
          <Link to="/movies/explore" className="py-2 hover:text-white">
            Explore
          </Link>
          <Link to="/movies/favourites" className="py-2 hover:text-white">
            Favourites
          </Link>
        </nav>
      </div>

      <p className="mt-4 border-t border-white/10 pt-4 text-sm text-slate-400">
        Movie data provided by{" "}
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-slate-200 underline underline-offset-4 hover:text-red-300"
        >
          TMDB
        </a>
      </p>
    </div>
  </footer>
  )
}

export default Footer
