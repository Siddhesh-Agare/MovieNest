import React, { useState } from 'react'
import { Link, Links } from 'react-router-dom'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const linkClass =
    "block rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-red-400";

  return (
    <header className="relative z-50 border-b border-white/10 bg-[#0b0f19] text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          onClick={closeMenu}
          className="rounded text-2xl font-bold tracking-tight focus-visible:ring-2 focus-visible:ring-red-400"
        >
          Movie<span className="text-red-400">Nest</span>
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 text-2xl hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-red-400 md:hidden"
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>

        <div
          id="main-menu"
          className={`absolute inset-x-0 top-full flex-col gap-1 border-y border-white/10 bg-[#0b0f19] px-4 py-3 shadow-xl md:static md:flex md:flex-row md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
            menuOpen ? "flex" : "hidden"
          }`}
        >
          <Link to="/" onClick={closeMenu} className={linkClass}>
            Home
          </Link>

          <Link to="/movies/explore" onClick={closeMenu} className={linkClass}>
            Explore
          </Link>

          <Link to="/movies/reels" onClick={closeMenu} className={linkClass}>
            Trailer Rush
          </Link>

          <Link
            to="/movies/favourites"
            onClick={closeMenu}
            className={linkClass}
          >
            Favourites
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar
