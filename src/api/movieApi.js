import axios from 'axios';

const API = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    accept: "application/json",
  },
});

export const getPopularMovies = async (page = 1) => {
  const response = await API.get("/movie/popular", {
    params: { page },
  });

  return response.data;
};

export const getTrendingMovies = async () => {
  const response = await API.get("/trending/movie/week");
  return response.data;
};

export const getMoviesDetail = async(movieId) =>{
    const response = await API.get(`/movie/${movieId}`);

    return response.data;
};

export const getSimilarMovies = async(movieId)=>{
    const response = await API.get(`/movie/${movieId}/similar`);

    return response.data;
};

