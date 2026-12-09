import axios from 'axios';

const API = axios.create({
  baseURL: "https://api.tmdb.org/3",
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

export const getMovieCast = async (id) => {
  const { data } = await API.get(`/movie/${id}/credits`);
  return data.cast ?? [];
};

export const searchMovies = async(query)=>{
    const response = await API.get("search/movie",{
        params:{
            query,
        },
    });

    return response.data.results;
}

export const getMovieGenres = async () => {
  const { data } = await API.get("/genre/movie/list");
  return data.genres;
};

export const getUpcomingMovies = async () => {
  const { data } = await API.get("/movie/upcoming", {
    params: { region: "IN" },
  });

  return data;
};

export const getMovieTrailer = async (id) => {
  const { data } = await API.get(`/movie/${id}/videos`);

  const trailers = (data.results ?? []).filter(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );

  return trailers.find((video) => video.official) ?? trailers[0] ?? null;
};

export const getMoviesByLanguage = async (language,page=1) => {
  const { data } = await API.get("/discover/movie", {
    params: {
      with_original_language: language,
      sort_by: "popularity.desc",
      page,
    },
  });

  return data.results;
};

export const getMoviesByGenre = async (genre, page = 1) => {
  const { data } = await API.get("/discover/movie", {
    params: { with_genres: genre, page },
  });

  return data.results;
};


