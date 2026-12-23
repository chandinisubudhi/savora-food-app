import { createSlice } from "@reduxjs/toolkit"; // imports createSlice to create and manage the cart

const cartSlice = createSlice({ // creates the cart slice

  name: "cart", // gives the slice its name

  initialState: [], // starts the cart with no items

  reducers: { // contains all the functions used to manage the cart

    // ADD ITEM TO CART
    addToCart: (state, action) => { // adds the selected item to the cart
      const existingItem = state.find(
        (item) => item.id === action.payload.id // checks whether the item is already in the cart
      );

      if (existingItem) { // runs if the item is already present
        existingItem.quantity += 1; // increases its quantity by one
      } else {
        const newItem = { // creates a new item for the cart
          ...action.payload, // copies all the details of the selected item
          quantity: 1 // sets its starting quantity to one
        };

        state.push(newItem); // adds the new item to the cart
      }
    },

    // REMOVE ITEM FROM CART
    removeFromCart: (state, action) => { // removes the selected item from the cart
      return state.filter(
        (item) => item.id !== action.payload // keeps all items except the selected one
      );
    },

    // INCREASE QUANTITY
    increaseQuantity: (state, action) => { // increases the quantity of a cart item
      const item = state.find(
        (item) => item.id === action.payload // finds the item using its id
      );

      if (item) { // checks whether the item is present
        item.quantity += 1; // increases the quantity by one
      }
    },

    // DECREASE QUANTITY
    decreaseQuantity: (state, action) => { // decreases the quantity of a cart item
      const item = state.find(
        (item) => item.id === action.payload // finds the item using its id
      );

      if (item && item.quantity > 1) { // checks that the item exists and quantity is above one
        item.quantity -= 1; // decreases the quantity by one
      }
    },

    // CLEAR ENTIRE CART
    clearCart: (state) => { // clears all the items from the cart
      return []; // returns an empty cart
    }

  }
});

// EXPORT ACTIONS
export const {addToCart,removeFromCart,increaseQuantity,decreaseQuantity,clearCart} = cartSlice.actions; // exports all the actions to use in other components

// EXPORT REDUCER
export default cartSlice.reducer; // exports the reducer to connect it with the redux store