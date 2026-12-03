import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMovieCast, getMoviesDetail, getSimilarMovies } from '../api/movieApi';
import { getBackdropUrl, getPosterUrl } from '../utils/constants';
import MovieGrid from '../components/MovieGrid';
import CastGrid from '../components/CastGrid';


const MovieDetails = () => {
    const [movie, setMovie] = useState({})
    const [similarMovies, setSimilarMovies] = useState([]);
    const [cast, setCast] = useState([])

    const {id} = useParams();

    const fetchMovieDetail = async()=>{
        const responsne = await getMoviesDetail(id);
        setMovie(responsne); 
        console.log(responsne);
        
    }

    const runtime=movie.runtime > 0 ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null;
    const rating=movie.vote_count > 0 ? `★ ${movie.vote_average.toFixed(1)}/10` : "Not yet rated";
    const production_companies=movie.production_companies?.map((company) => company.name);
    const production_countries=movie.production_countries?.map((country) => country.name);
    const releaseDate=movie.release_date;

    const fetchSimilarMovies = async()=>{
        const response = await getSimilarMovies(id);
        console.log('similar');
        
        setSimilarMovies(response.results)
        
    }

    const fetchMovieCast = async()=>{
        const response = await getMovieCast(id);
        console.log(response);
        setCast(response)
        
    }

    useEffect(()=>{
        fetchMovieDetail();
        fetchSimilarMovies();
        fetchMovieCast();
        window.scrollTo(0,0)
    },[id])

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">

        {/* Backdrop Section */}
        <div className="relative md:min-h-[650px]">

            {/* Backdrop Image */}
            <div className="absolute top-0 left-0 w-full h-[260px] sm:h-[380px] md:h-full overflow-hidden">

                {movie.backdrop_path && (
                    <img
                        src={getBackdropUrl(movie.backdrop_path)}
                        alt={movie.title}
                        className="w-full h-full object-cover object-center"
                    />
                )}

                {/* Mobile Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/10 to-black/20 md:hidden"></div>

                {/* Desktop Gradient */}
                <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/85 to-[#0b0f19]/30"></div>

                <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-black/20"></div>

            </div>

            {/* Movie Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-10 md:py-16">

                {/* Back Button */}
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg text-sm text-gray-200 hover:bg-white/10 hover:text-white transition mb-6 md:mb-10"
                >
                    ← Back to Movies
                </Link>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 mt-24 sm:mt-40 md:mt-0">

                    {/* Movie Poster */}
                    <div className="w-[160px] sm:w-[220px] md:w-[280px] lg:w-[300px] shrink-0">

                        {movie.poster_path ? (
                            <img
                                src={getPosterUrl(movie.poster_path)}
                                alt={movie.title}
                                className="w-full aspect-[2/3] object-cover rounded-xl shadow-2xl border border-white/10"
                            />
                        ) : (
                            <div className="w-full aspect-[2/3] rounded-xl bg-slate-800 flex items-center justify-center text-gray-400 text-sm">
                                Poster unavailable
                            </div>
                        )}

                    </div>

                    {/* Movie Information */}
                    <div className="flex-1 min-w-0 w-full md:py-4">

                        {/* Title */}
                        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight mb-3 text-center md:text-left break-words">
                            {movie.title}
                        </h1>

                        {/* Tagline */}
                        {movie.tagline && (
                            <p className="text-gray-400 italic text-sm sm:text-lg mb-6 text-center md:text-left">
                                {movie.tagline}
                            </p>
                        )}

                        {/* Rating, Runtime and Release Date */}
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 mb-6">

                            <span className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-3 py-2 rounded-lg text-sm font-semibold">
                                {rating}
                            </span>

                            {releaseDate && (
                                <span className="text-gray-300 text-sm">
                                    {releaseDate}
                                </span>
                            )}

                            {runtime && (
                                <>
                                    <span className="text-gray-500">•</span>

                                    <span className="text-gray-300 text-sm">
                                        {runtime}
                                    </span>
                                </>
                            )}

                            {movie.original_language && (
                                <span className="border border-gray-500 px-3 py-1 rounded text-xs uppercase">
                                    {movie.original_language}
                                </span>
                            )}

                        </div>

                        {/* Genres */}
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 mb-8">

                            {movie.genres?.map((genre) => (
                                <span
                                    key={genre.id}
                                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 border border-white/10 text-xs sm:text-sm text-gray-200"
                                >
                                    {genre.name}
                                </span>
                            ))}

                        </div>

                        {/* Overview */}
                        <div className="mb-8">

                            <h2 className="text-xl sm:text-2xl font-semibold mb-3">
                                Overview
                            </h2>

                            <p className="text-gray-300 leading-relaxed text-sm sm:text-base lg:text-lg max-w-3xl">
                                {movie.overview || "Overview not available."}
                            </p>

                        </div>

                        {/* Basic Movie Details */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-8 border-t border-white/10 pt-6">

                            <div>
                                <p className="text-gray-500 text-xs sm:text-sm mb-2">
                                    Status
                                </p>

                                <p className="font-medium text-sm sm:text-base">
                                    {movie.status || "Not available"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-xs sm:text-sm mb-2">
                                    Original Title
                                </p>

                                <p className="font-medium text-sm sm:text-base break-words">
                                    {movie.original_title || "Not available"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-xs sm:text-sm mb-2">
                                    Total Votes
                                </p>

                                <p className="font-medium text-sm sm:text-base">
                                    {movie.vote_count?.toLocaleString() ?? "Not available"}
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

        {/* Additional Movie Details */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 md:pb-16">

            {/* Section Heading */}
            <h2 className="text-xl sm:text-2xl font-bold mb-6 border-l-4 border-red-500 pl-4">
                Movie Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

                {/* Production Companies */}
                <div className="bg-[#131925] border border-white/10 rounded-xl p-4 sm:p-6">

                    <h3 className="text-base sm:text-lg font-semibold mb-4">
                        Production Companies
                    </h3>

                    <div className="flex flex-wrap gap-2 sm:gap-3">

                        {production_companies?.length > 0 ? (
                            production_companies.map((company, index) => (
                                <span
                                    key={index}
                                    className="max-w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs sm:text-sm text-gray-300 break-words"
                                >
                                    {company}
                                </span>
                            ))
                        ) : (
                            <p className="text-gray-500 text-sm">
                                Not available
                            </p>
                        )}

                    </div>

                </div>

                {/* Production Countries */}
                <div className="bg-[#131925] border border-white/10 rounded-xl p-4 sm:p-6">

                    <h3 className="text-base sm:text-lg font-semibold mb-4">
                        Production Countries
                    </h3>

                    <div className="flex flex-wrap gap-2 sm:gap-3">

                        {production_countries?.length > 0 ? (
                            production_countries.map((country, index) => (
                                <span
                                    key={index}
                                    className="max-w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs sm:text-sm text-gray-300 break-words"
                                >
                                    {country}
                                </span>
                            ))
                        ) : (
                            <p className="text-gray-500 text-sm">
                                Not available
                            </p>
                        )}

                    </div>

                </div>

                {/* Budget */}
                <div className="bg-[#131925] border border-white/10 rounded-xl p-4 sm:p-6">

                    <p className="text-gray-400 text-sm mb-3">
                        Budget
                    </p>

                    <h3 className="text-xl sm:text-3xl font-bold break-words">
                        {movie.budget > 0
                            ? `$${movie.budget.toLocaleString()}`
                            : "Not available"}
                    </h3>

                </div>

                {/* Revenue */}
                <div className="bg-[#131925] border border-white/10 rounded-xl p-4 sm:p-6">

                    <p className="text-gray-400 text-sm mb-3">
                        Revenue
                    </p>

                    <h3 className="text-xl sm:text-3xl font-bold text-green-400 break-words">
                        {movie.revenue > 0
                            ? `$${movie.revenue.toLocaleString()}`
                            : "Not available"}
                    </h3>

                </div>

            </div>

            {/* Official Website */}
            {movie.homepage && (
                <div className="mt-6 sm:mt-8">

                    <a
                        href={movie.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block sm:inline-block text-center bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg text-sm sm:text-base font-semibold transition-colors"
                    >
                        Visit Official Website ↗
                    </a>

                </div>
            )}

        </div>

        {cast?.length > 0 && (
  <section
    aria-labelledby="similar-movies-heading"
    className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 md:pb-16"
  >
    <h2
      id="similar-movies-heading"
      className="mb-5 border-l-4 border-red-500 pl-4 text-xl font-bold sm:text-2xl"
    >
      Movie Cast
    </h2>

    <CastGrid cast={cast}/>
  </section>
)}

        

        {similarMovies?.length > 0 && (
  <section
    aria-labelledby="similar-movies-heading"
    className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 md:pb-16"
  >
    <h2
      id="similar-movies-heading"
      className="mb-5 border-l-4 border-red-500 pl-4 text-xl font-bold sm:text-2xl"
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
