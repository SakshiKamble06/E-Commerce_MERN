import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import api from "../api/axios.js";

const initialState = {
  cart: { products: [] },
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

// ---------------- THUNKS ----------------

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/cart/getCart");
      return data.cart || { products: [] };
    } catch (error) {
      // customer-only route; swallow errors for non-customers / logged-out users
      return rejectWithValue(error?.response?.data?.message || "Could not load cart");
    }
  }
);

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ product_id, quantity = 1 }, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/api/cart/addToCart", { product_id, quantity });
      toast.success("Added to cart");
      return data.cart;
    } catch (error) {
      const message = error?.response?.data?.message || "Could not add to cart";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const increaseQuantity = createAsyncThunk(
  "cart/increaseQuantity",
  async (productId, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/api/cart/increaseQuantity/${productId}`);
      return data.cart;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Could not update quantity");
    }
  }
);

export const decreaseQuantity = createAsyncThunk(
  "cart/decreaseQuantity",
  async (productId, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/api/cart/decreaseQuantity/${productId}`);
      return data.cart;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Could not update quantity");
    }
  }
);

export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (productId, { rejectWithValue }) => {
    try {
      const { data } = await api.delete(`/api/cart/removeProduct/${productId}`);
      toast.info("Removed from cart");
      return data.cart;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Could not remove item");
    }
  }
);

export const clearCart = createAsyncThunk(
  "cart/clearCart",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.delete("/api/cart/clearCart");
      return data.cart;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Could not clear cart");
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Local, synchronous reset — used on logout so we don't wait on a network call
    resetCart: (state) => {
      state.cart = { products: [] };
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchCart
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cart = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // addToCart / increaseQuantity / decreaseQuantity / removeFromCart / clearCart
      // all return the fresh cart on success — just replace state.cart
      .addMatcher(
        (action) =>
          action.type.startsWith("cart/") &&
          action.type.endsWith("/fulfilled") &&
          action.type !== fetchCart.fulfilled.type,
        (state, action) => {
          state.cart = action.payload;
        }
      );
  },
});

export const { resetCart } = cartSlice.actions;

// ---------------- SELECTORS ----------------

export const selectCart = (state) => state.cart.cart;
export const selectCartItems = (state) => state.cart.cart?.products || [];
export const selectCartCount = (state) =>
  (state.cart.cart?.products || []).reduce((sum, item) => sum + item.quantity, 0);

export default cartSlice.reducer;
