import React from 'react'
import { getPopularMovies } from './api/movieApi'
import Home from './pages/Home';

const App = () => {

  const handlClick = async()=>{
    const data = await getPopularMovies();
    console.log(data);
    
  }

  return (
    <div>
      <Home/>
    </div>
  )
}

export default App
