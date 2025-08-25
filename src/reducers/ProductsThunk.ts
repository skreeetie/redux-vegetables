import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch(
      "https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json"
    );
    const data = await res.json();

    return data;
  }
);
