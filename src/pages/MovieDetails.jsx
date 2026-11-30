import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMoviesDetail } from '../api/movieApi';
import { getBackdropUrl, getPosterUrl } from '../utils/constants';

const MovieDetails = () => {
    const [movie, setMovie] = useState({})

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

    useEffect(()=>{
        fetchMovieDetail()
    },[])

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">

        {/* Backdrop Section */}
        <div className="relative min-h-[650px]">

            {movie.backdrop_path && (
                <img
                    src={getBackdropUrl(movie.backdrop_path)}
                    alt={movie.title}
                    className="absolute inset-0 w-full h-full object-cover"
                />
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/85 to-[#0b0f19]/30"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-black/20"></div>

            {/* Movie Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition mb-10"
                >
                    ← Back to Movies
                </Link>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-10">

                    {/* Movie Poster */}
                    <div className="w-[250px] md:w-[300px] shrink-0">
                        {movie.poster_path && (
                            <img
                                src={getPosterUrl(movie.poster_path)}
                                alt={movie.title}
                                className="w-full rounded-xl shadow-2xl border border-white/10"
                            />
                        )}
                    </div>

                    {/* Movie Information */}
                    <div className="flex-1 py-4">

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
                            {movie.title}
                        </h1>

                        {movie.tagline && (
                            <p className="text-gray-400 italic text-lg mb-6">
                                {movie.tagline}
                            </p>
                        )}

                        {/* Rating, Release Date and Runtime */}
                        <div className="flex flex-wrap items-center gap-4 mb-6">

                            <span className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-4 py-2 rounded-lg font-semibold">
                                {rating}
                            </span>

                            {releaseDate && (
                                <span className="text-gray-300">
                                    {releaseDate}
                                </span>
                            )}

                            {runtime && (
                                <>
                                    <span className="text-gray-500">•</span>
                                    <span className="text-gray-300">
                                        {runtime}
                                    </span>
                                </>
                            )}

                            <span className="border border-gray-500 px-3 py-1 rounded text-sm uppercase">
                                {movie.original_language}
                            </span>

                        </div>

                        {/* Genres */}
                        <div className="flex flex-wrap gap-3 mb-8">
                            {movie.genres?.map((genre) => (
                                <span
                                    key={genre.id}
                                    className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm text-gray-200"
                                >
                                    {genre.name}
                                </span>
                            ))}
                        </div>

                        {/* Overview */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-semibold mb-3">
                                Overview
                            </h2>

                            <p className="text-gray-300 leading-relaxed text-base md:text-lg max-w-3xl">
                                {movie.overview || "Overview not available."}
                            </p>
                        </div>

                        {/* Movie Status */}
                        <div className="flex flex-wrap gap-8">

                            <div>
                                <p className="text-gray-500 text-sm mb-1">
                                    Status
                                </p>
                                <p className="font-medium">
                                    {movie.status || "Not available"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm mb-1">
                                    Original Title
                                </p>
                                <p className="font-medium">
                                    {movie.original_title}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm mb-1">
                                    Total Votes
                                </p>
                                <p className="font-medium">
                                    {movie.vote_count?.toLocaleString()}
                                </p>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </div>

        {/* Additional Movie Details */}
        <div className="max-w-7xl mx-auto px-6 pb-16">

            <h2 className="text-2xl font-bold mb-6 border-l-4 border-red-500 pl-4">
                Movie Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Production Companies */}
                <div className="bg-[#131925] border border-white/10 rounded-xl p-6">

                    <h3 className="text-lg font-semibold mb-5">
                        Production Companies
                    </h3>

                    <div className="flex flex-wrap gap-3">
                        {production_companies?.length > 0 ? (
                            production_companies.map((company, index) => (
                                <span
                                    key={index}
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-300"
                                >
                                    {company}
                                </span>
                            ))
                        ) : (
                            <p className="text-gray-500">Not available</p>
                        )}
                    </div>

                </div>

                {/* Production Countries */}
                <div className="bg-[#131925] border border-white/10 rounded-xl p-6">

                    <h3 className="text-lg font-semibold mb-5">
                        Production Countries
                    </h3>

                    <div className="flex flex-wrap gap-3">
                        {production_countries?.length > 0 ? (
                            production_countries.map((country, index) => (
                                <span
                                    key={index}
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-300"
                                >
                                    {country}
                                </span>
                            ))
                        ) : (
                            <p className="text-gray-500">Not available</p>
                        )}
                    </div>

                </div>

                {/* Budget */}
                <div className="bg-[#131925] border border-white/10 rounded-xl p-6">
                    <p className="text-gray-400 mb-2">Budget</p>

                    <h3 className="text-3xl font-bold">
                        {movie.budget > 0
                            ? `$${movie.budget.toLocaleString()}`
                            : "Not available"}
                    </h3>
                </div>

                {/* Revenue */}
                <div className="bg-[#131925] border border-white/10 rounded-xl p-6">
                    <p className="text-gray-400 mb-2">Revenue</p>

                    <h3 className="text-3xl font-bold text-green-400">
                        {movie.revenue > 0
                            ? `$${movie.revenue.toLocaleString()}`
                            : "Not available"}
                    </h3>
                </div>

            </div>

            {/* Official Website */}
            {movie.homepage && (
                <div className="mt-8">
                    <a
                        href={movie.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Visit Official Website ↗
                    </a>
                </div>
            )}

        </div>
    </div>
);
}

export default MovieDetails
