import { configureStore } from "@reduxjs/toolkit";
import favouritesReducer from '../redux/features/favouritesSlice'


export const store = configureStore({
    reducer:{
        favourites: favouritesReducer
    }
})