import React from 'react'
import { getPopularMovies } from './api/movieApi'
import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import MovieDetails from './pages/MovieDetails';

const App = () => {


  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/movie/:id' element={<MovieDetails/>}/>
      </Routes>
    </div>
  )
}

export default App
