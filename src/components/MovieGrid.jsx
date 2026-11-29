import React from 'react'
import MovieCard from './MovieCard'

const MovieGrid = ({movies}) => {
  return (
    <div className='flex flex-wrap'>
      {
        movies.map((movie)=>{
            return <MovieCard key={movie.id} movie={movie} />
        })
      }
    </div>
  )
}

export default MovieGrid
