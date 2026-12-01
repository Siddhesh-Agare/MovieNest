import React from 'react'
import { getPopularMovies } from './api/movieApi'
import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import MovieDetails from './pages/MovieDetails';
import Explore from './pages/Explore';

const App = () => {


  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/movie/:id' element={<MovieDetails/>}/>
        <Route path='/movies/explore' element={<Explore/>}/>
      </Routes>
    </div>
  )
}

export default App
