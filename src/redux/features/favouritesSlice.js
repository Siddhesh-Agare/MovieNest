import { createSlice } from "@reduxjs/toolkit";

export const favouritesKey = "movienest-favourites";

function loadFavourites() {
  try {
    const movies = JSON.parse(localStorage.getItem(favouritesKey) ?? "[]");
    return Array.isArray(movies) ? movies : [];
  } catch {
    return [];
  }
}


const favouriteSlice = createSlice({
    name:"favourite",
    initialState:{
        movies:loadFavourites(),
    },
    reducers:{

        addFavourite(state, action){
            const movie = action.payload;

           const alreadySaved = state.movies.some((savedMovie) => savedMovie.id === movie.id);
            
            if (!alreadySaved) {
                state.movies.push(movie);
            }
        },

        removeFavourite(state,action){
            const movieId = action.payload;

            state.movies = state.movies.filter((savedMovie) => savedMovie.id !== movieId)
        }

    },
})

export const {addFavourite,removeFavourite} = favouriteSlice.actions;
export default favouriteSlice.reducer;