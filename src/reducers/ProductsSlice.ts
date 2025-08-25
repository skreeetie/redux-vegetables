import { createSlice } from "@reduxjs/toolkit";
import type { Data } from "../env/Products.env";
import { fetchProducts } from "./ProductsThunk";

interface ProductsState {
  productsList: Data[];
  isLoading: boolean;
}

const initialState: ProductsState = {
  productsList: [],
  isLoading: false,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productsList = action.payload;
      });
  },
});

export default productsSlice.reducer;
