import React, { useEffect, useState } from 'react'
import { getPopularMovies, getTrendingMovies } from '../api/movieApi'
import { getPosterUrl } from '../utils/constants';
import MovieGrid from '../components/MovieGrid';

const Home = () => {

  const [movies, setMovies] = useState([])

  const fetchPopularMovies = async()=>{
    const response  = await getPopularMovies();
    // console.log(response.results);
    
    const data = response.results.map((movie)=>({
      id:movie.id,
      language:movie.original_language,
      title:movie.original_title,
      poster_path:movie.poster_path,
      year:movie.release_date.split("-")[0],
      rating:movie.vote_average.toFixed(1)
    }));
    setMovies(data)
  }

  const fetchTrendingMovies = async()=>{
    const response = await getTrendingMovies();
    console.log(response.results);
    
  }

  useEffect(()=>{
    fetchPopularMovies();
    fetchTrendingMovies();
  },[])

  return (
    <div>
      <MovieGrid movies={movies}/>
    </div>
  )
}

export default Home
