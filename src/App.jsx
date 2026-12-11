import React from 'react'
import { getPopularMovies } from './api/movieApi'
import Home from './pages/Home';
import { Outlet, Route, Routes } from 'react-router-dom';
import MovieDetails from './pages/MovieDetails';
import Explore from './pages/Explore';
import Navbar from './components/Navbar';
import Favourites from './pages/Favourites';
import Reels from './pages/Reels';
import BrowseLanguage from './pages/BrowseLanguage';
import Footer from './components/Footer';

const App = () => {


  return (
    <div>
      <Navbar/>
      <Routes>
        <Route element={<><div><Outlet/></div><Footer/></>}>

        <Route path='/' element={<Home/>}/>
        <Route path='/movie/:id' element={<MovieDetails/>}/>
        <Route path='/movies/explore' element={<Explore/>}/>
        <Route path='/movies/favourites' element={<Favourites/>}/>
        
        </Route>

        <Route path="/movies/reels" element={<Reels/>} />
        <Route path='/movies/browse' element={<BrowseLanguage/>}/>
      </Routes>
      
    </div>
  )
}

export default App
