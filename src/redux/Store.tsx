import { configureStore } from "@reduxjs/toolkit";
import CartSlice from '../redux/slices/CartSlice';
import categories from '../redux/slices/Category';
import Searchitem from'../redux/slices/SearchSlice';



const Store=configureStore({
    reducer:{
        cart:CartSlice,
        Category:categories,
        search: Searchitem,
    }
})

export default Store;

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;