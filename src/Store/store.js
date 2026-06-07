import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "../Component/Slicer/CartSlicer";

const savedCart = localStorage.getItem("cartItems");
const savedWishlist = localStorage.getItem("wishlistItems");

const preloadedState = {
  cart: {
    cartItems: savedCart ? JSON.parse(savedCart) : [],
    wishlistItems: savedWishlist ? JSON.parse(savedWishlist) : [],
  },
};

export const store = configureStore({
  reducer: {
    cart: CartReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  localStorage.setItem(
    "cartItems",
    JSON.stringify(store.getState().cart.cartItems)
  );
  localStorage.setItem(
    "wishlistItems",
    JSON.stringify(store.getState().cart.wishlistItems)
  );
});