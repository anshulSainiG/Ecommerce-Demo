import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "./CartSlice";

export interface categoryItem {
  id: number;
  img: string;
  name: string;
  price: number;
  desc: string;
  category: string;
  rating: number;
  qyt: number;
}

interface CategoryState {
  categories: categoryItem[];
}

const initialState: CategoryState = {
  categories: [],
};

const Categoryslice = createSlice({
  name: "category",
  initialState,
  reducers: {
    updateCategory: (state, action: PayloadAction<categoryItem[]>) => {
      state.categories = [...action.payload];
    },
  },
});

export const { updateCategory } = Categoryslice.actions;

export default Categoryslice.reducer;
