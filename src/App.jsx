import React from 'react'
import { getPopularMovies } from './api/movieApi'
import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import MovieDetails from './pages/MovieDetails';
import Explore from './pages/Explore';
import Navbar from './components/Navbar';
import Favourites from './pages/Favourites';

const App = () => {


  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/movie/:id' element={<MovieDetails/>}/>
        <Route path='/movies/explore' element={<Explore/>}/>
        <Route path='/movies/favourites' element={<Favourites/>}/>
      </Routes>
    </div>
  )
}

export default App
