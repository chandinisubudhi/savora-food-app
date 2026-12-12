
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {

    // ADD ITEM TO CART
    addToCart: (state, action) => {
      const existingItem = state.find(
        item => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        const finalObject = {
          ...action.payload,
          quantity: 1
        };

        state.push(finalObject);
      }
    },

    // REMOVE ITEM FROM CART
    removeFromCart: (state, action) => {
      return state.filter(
        item => item.id !== action.payload
      );
    },

    // INCREASE QUANTITY
    increaseQuantity: (state, action) => {
      const item = state.find(
        item => item.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // DECREASE QUANTITY
    decreaseQuantity: (state, action) => {
      const item = state.find(
        item => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    }

  }
});

// EXPORT ACTIONS
export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} = cartSlice.actions;

// EXPORT REDUCER
export default cartSlice.reducer;
