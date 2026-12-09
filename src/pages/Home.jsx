import React, { useEffect, useState } from 'react'
import { getMoviesByLanguage, getPopularMovies, getTrendingMovies, getUpcomingMovies } from '../api/movieApi'
import { getPosterUrl } from '../utils/constants';
import MovieGrid from '../components/MovieGrid';
import MovieHero from '../components/MovieHero';
import MovieHeroCarousel from '../components/MovieHeroCarousel';
import LanguageGrid from '../components/LanguageGrid';

const Home = () => {

  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  const fetchPopularMovies = async()=>{
    const response  = await getPopularMovies();
    // console.log(response.results);
    
    const data = response.results.map((movie)=>({
      id:movie.id,
      language:movie.original_language,
      title:movie.original_title,
      poster_path:movie.poster_path,
      backdrop_path:movie.backdrop_path,
      year:movie.release_date.split("-")[0],
      rating:movie.vote_average.toFixed(1),
      overview:movie.overview
    }));
    setPopularMovies(data)
    
  }

  // console.log(popularMovies);
  // const featuredMovie = popularMovies.filter((movie)=>movie.backdrop_path).slice(0,5)
  // console.log(featuredMovie);
  

  const fetchTrendingMovies = async()=>{
    const response = await getTrendingMovies();
    // console.log(response.results);

    const data = response.results.map((movie)=>({
      id:movie.id,
      language:movie.original_language,
      title:movie.original_title,
      poster_path:movie.poster_path,
      year:movie.release_date.split("-")[0],
      rating:movie.vote_average.toFixed(1)
    }));
    setTrendingMovies(data)
    
  }

  const fetchUpcomingMovies = async()=>{

     const response = await getUpcomingMovies();
    // console.log(response.results);

    const data = response.results.map((movie)=>({
      id:movie.id,
      language:movie.original_language,
      title:movie.original_title,
      poster_path:movie.poster_path,
      year:movie.release_date.split("-")[0],
      // rating:movie.vote_average.toFixed(1)
    }));

    setUpcomingMovies(data);

  }

  // const fetchMovieByLanguage = async()=>{
  //   const response = await getMoviesByLanguage()
  // }


  useEffect(()=>{
    fetchPopularMovies();
    fetchTrendingMovies();
    fetchUpcomingMovies();
    
  },[])

  return (
     <main className="min-h-screen bg-slate-950 text-white">
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-12 pt-5 sm:px-6 sm:pt-8 lg:space-y-14 lg:px-8">
      <MovieHeroCarousel movies={popularMovies} />

      <section aria-labelledby="trending-heading" className="min-w-0">
        <h2
          id="trending-heading"
          className="mb-4 text-xl font-bold tracking-tight sm:text-2xl"
        >
          Trending This Week
        </h2>

        <MovieGrid movies={trendingMovies} showArrows />
      </section>
      <section aria-labelledby="trending-heading" className="min-w-0">
        <h2
          id="trending-heading"
          className="mb-4 text-xl font-bold tracking-tight sm:text-2xl"
        >
          Trending This Week
        </h2>

        <LanguageGrid/>
      </section>

      <section aria-labelledby="popular-heading" className="min-w-0">
        <h2
          id="popular-heading"
          className="mb-4 text-xl font-bold tracking-tight sm:text-2xl"
        >
          Upcomming Movies
        </h2>

        <MovieGrid movies={upcomingMovies} showArrows />
      </section>

      <section aria-labelledby="popular-heading" className="min-w-0">
        <h2
          id="popular-heading"
          className="mb-4 text-xl font-bold tracking-tight sm:text-2xl"
        >
          Popular Movies
        </h2>

        <MovieGrid movies={popularMovies} showArrows />
      </section>
    </div>
  </main>
  )
}

export default Home
