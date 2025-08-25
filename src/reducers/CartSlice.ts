import { createSlice } from "@reduxjs/toolkit";
import type { ModalData } from "../env/Products.env";

interface CartState {
  cartList: ModalData[];
}

const initialState: CartState = {
  cartList: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cartList = [...state.cartList, { ...action.payload }];
    },
    editCart: (state, action) => {
      state.cartList = [
        ...state.cartList.filter((item) => item.id !== action.payload.id),
        { ...action.payload },
      ];
    },
    deleteItem: (state, action) => {
      state.cartList = state.cartList.filter(
        (item) => item.id !== action.payload.id
      );
    },
    editAmount: (state, action) => {
      for (let i = 0; i < state.cartList.length; i++) {
        if (state.cartList[i].id === action.payload.id) {
          state.cartList[i].count = action.payload.count;
        }
      }
    },
  },
});

export const { addToCart, editCart, deleteItem, editAmount } =
  cartSlice.actions;

export default cartSlice.reducer;
