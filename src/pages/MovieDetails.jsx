import React, { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getMovieCast, getMoviesDetail, getMovieTrailer, getSimilarMovies } from '../api/movieApi';
import { getBackdropUrl, getPosterUrl } from '../utils/constants';
import MovieGrid from '../components/MovieGrid';
import CastGrid from '../components/CastGrid';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { addFavourite, removeFavourite, favouritesKey } from '../redux/features/favouritesSlice';


const MovieDetails = () => {
    const [movie, setMovie] = useState({})
    const [similarMovies, setSimilarMovies] = useState([]);
    const [cast, setCast] = useState([])
    const dispatch = useDispatch();
    const store = useStore();
    const location = useLocation();
    const backTo = location.state?.from ?? "/";
    const [trailer, setTrailer] = useState(null);
    const [showTrailer, setShowTrailer] = useState(false);


    const {id} = useParams();
    const movieId = Number(id);

    // const isFavourite = useSelector((state)=>{
    //     state.favourites.movies.some((savedMovie)=>savedMovie.id === movieId)
    // })

    const favourites = useSelector((state) => state.favourites.movies);
    const isFavourite = favourites.some((savedMovie) => savedMovie.id === movieId);

    const fetchMovieDetail = async()=>{
        const responsne = await getMoviesDetail(id);
        setMovie(responsne); 
        // console.log(responsne);
        
    }

    const runtime=movie.runtime > 0 ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null;
    const rating=movie.vote_count > 0 ? `★ ${movie.vote_average.toFixed(1)}/10` : "Not yet rated";
    const production_companies=movie.production_companies?.map((company) => company.name);
    const production_countries=movie.production_countries?.map((country) => country.name);
    const releaseDate=movie.release_date;

    const fetchSimilarMovies = async()=>{
        const response = await getSimilarMovies(id);
        // console.log('similar');
        
        setSimilarMovies(response.results)
        
    }

    const fetchMovieCast = async()=>{
        const response = await getMovieCast(id);
        // console.log(response);
        setCast(response)
        
    }

    const fetchMovieTrailer = async()=>{
        const response = await getMovieTrailer(id);
        // console.log(response);
        setTrailer(response);
        
    }

    useEffect(()=>{
        fetchMovieDetail();
        fetchSimilarMovies();
        fetchMovieCast();
        fetchMovieTrailer();
        window.scrollTo(0,0)
    },[id])

  return (
  <div className="min-h-screen bg-[#0b0f19] text-white">
    <section className="relative isolate overflow-hidden">
      {movie.backdrop_path && (
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 sm:h-80 lg:h-[540px]">
          <img
            src={getBackdropUrl(movie.backdrop_path)}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/50 to-black/20" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/70 to-transparent lg:block" />
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 lg:px-8 lg:pt-8">
        <Link
          to={backTo}
          className="inline-flex min-h-11 items-center rounded-lg border border-white/20 bg-black/50 px-4 text-sm font-medium backdrop-blur-sm hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-red-400"
        >
          ← Back
        </Link>

        <div
          className={`grid items-start gap-6 md:grid-cols-[180px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 ${
            movie.backdrop_path ? "mt-24 sm:mt-36 md:mt-16 lg:mt-12" : "mt-8"
          }`}
        >
          <div className="mx-auto w-36 sm:w-44 md:mx-0 md:w-full">
            {movie.poster_path ? (
              <img
                src={getPosterUrl(movie.poster_path)}
                alt={`${movie.title} poster`}
                className="aspect-[2/3] w-full rounded-2xl border border-white/15 object-cover shadow-2xl"
              />
            ) : (
              <div className="grid aspect-[2/3] place-items-center rounded-2xl bg-slate-800 p-3 text-center text-sm text-slate-300">
                Poster unavailable
              </div>
            )}
          </div>

          <div className="min-w-0">
            <div className="text-center md:text-left">
              <h1 className="break-words text-3xl font-bold tracking-tight sm:text-4xl lg:text-6xl">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="mt-2 italic text-slate-300">{movie.tagline}</p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-slate-200 md:justify-start">
                <span className="rounded-md bg-amber-300 px-2.5 py-1 font-semibold text-slate-950">
                  {rating}
                </span>

                {releaseDate && <span>{releaseDate}</span>}
                {runtime && <span>{runtime}</span>}

                {movie.original_language && (
                  <span className="rounded border border-white/20 px-2 py-1 text-xs uppercase">
                    {movie.original_language}
                  </span>
                )}
              </div>

              {movie.genres?.length > 0 && (
                <ul
                  aria-label="Genres"
                  className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start"
                >
                  {movie.genres.map((genre) => (
                    <li
                      key={genre.id}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200 sm:text-sm"
                    >
                      {genre.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
              {trailer?.key && (
                <button
                  type="button"
                  aria-expanded={showTrailer}
                  aria-controls="movie-trailer"
                  onClick={() => setShowTrailer((open) => !open)}
                  className="rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  {showTrailer ? "Hide Trailer" : "▶ Watch Trailer"}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (isFavourite) {
                    dispatch(removeFavourite(movieId));
                    const updatedMovies = store.getState().favourites.movies;
                    localStorage.setItem(favouritesKey, JSON.stringify(updatedMovies));
                  } else {
                    dispatch(
                      addFavourite({
                        id: movieId,
                        title: movie.title,
                        poster_path: movie.poster_path,
                        rating:
                          movie.vote_count > 0
                            ? movie.vote_average.toFixed(1)
                            : null,
                        year: movie.release_date?.slice(0, 4),
                        language: movie.original_language,
                      })
                    );
                    const updatedMovies = store.getState().favourites.movies;
                    localStorage.setItem(favouritesKey, JSON.stringify(updatedMovies));
                  }
                }}
                className={`rounded-lg border px-5 py-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-red-400 ${
                  isFavourite
                    ? "border-red-400/40 bg-red-500/10 text-red-200 hover:bg-red-500/20"
                    : "border-white/20 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
              </button>

              {movie.homepage && (
                <a
                  href={movie.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-center text-sm font-semibold transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  Official Website ↗
                </a>
              )}
            </div>

            {trailer?.key && (
              <div id="movie-trailer" hidden={!showTrailer}>
                {showTrailer && (
                  <div className="mt-5 max-w-3xl overflow-hidden rounded-xl border border-white/15 bg-black">
                    <iframe
                      src={`https://www.youtube.com/embed/${encodeURIComponent(trailer.key)}`}
                      title={`${movie.title} trailer`}
                      className="block aspect-video min-h-[200px] w-full"
                      allow="encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
              </div>
            )}

            <section aria-labelledby="overview-heading" className="mt-8">
              <h2 id="overview-heading" className="text-lg font-semibold">
                Overview
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {movie.overview || "Overview not available."}
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>

    <section
      aria-labelledby="movie-information-heading"
      className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"
    >
      <h2
        id="movie-information-heading"
        className="mb-5 border-l-4 border-red-500 pl-4 text-xl font-bold sm:text-2xl"
      >
        Movie Information
      </h2>

      <dl className="grid gap-3 rounded-2xl border border-white/10 bg-[#131925] p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {[
          ["Status", movie.status],
          ["Original Title", movie.original_title],
          ["Total Votes", movie.vote_count?.toLocaleString()],
          ["Production Companies", production_companies?.join(", ")],
          ["Production Countries", production_countries?.join(", ")],
          ["Budget", movie.budget > 0 ? `$${movie.budget.toLocaleString()}` : null],
          [
            "Box Office Revenue",
            movie.revenue > 0 ? `$${movie.revenue.toLocaleString()}` : null,
          ],
        ].map(([label, value]) => (
          <div key={label} className="min-w-0 rounded-xl bg-white/5 p-4">
            <dt className="text-sm text-slate-400">{label}</dt>
            <dd className="mt-1 break-words text-sm font-medium text-slate-100">
              {value || "Not available"}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    {cast?.length > 0 && <CastGrid key={id} cast={cast} />}

    {similarMovies?.length > 0 && (
      <section
        aria-labelledby="similar-movies-heading"
        className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8"
      >
        <h2
          id="similar-movies-heading"
          className="mb-4 border-l-4 border-red-500 pl-4 text-xl font-bold sm:text-2xl"
        >
          Similar Movies
        </h2>

        <MovieGrid key={id} movies={similarMovies} showArrows />
      </section>
    )}
  </div>
);
}

export default MovieDetails
