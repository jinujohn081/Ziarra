import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ======================
// HELPERS
// ======================

// Generate unique cart key
const getCartKey = (userId, guestId) => {
  if (userId) return `cart_${userId}`;

  if (guestId) return `cart_guest_${guestId}`;

  return "cart_guest";
};

// Save cart to localStorage
const saveCartToStorage = (cart, userId, guestId) => {
  const cartKey = getCartKey(userId, guestId);

  localStorage.setItem(cartKey, JSON.stringify(cart));
};

// ======================
// FETCH CART
// ======================

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async ({ userId, guestId }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        {
          params: {
            userId,
            guestId,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error(error);

      return rejectWithValue(error.response?.data);
    }
  }
);

// ======================
// ADD TO CART
// ======================

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (
    { productId, quantity, size, color, guestId, userId },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        {
          productId,
          quantity,
          size,
          color,
          guestId,
          userId,
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// ======================
// UPDATE CART ITEM
// ======================

export const updateCartItemQuantity = createAsyncThunk(
  "cart/updateCartQuantity",
  async (
    { productId, quantity, size, color, guestId, userId },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        {
          productId,
          quantity,
          size,
          color,
          guestId,
          userId,
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// ======================
// REMOVE FROM CART
// ======================

export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async ({ productId, guestId, userId, size, color }, { rejectWithValue }) => {
    try {
      const response = await axios({
        method: "DELETE",
        url: `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        data: {
          productId,
          guestId,
          userId,
          size,
          color,
        },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// ======================
// MERGE GUEST CART
// ======================

export const mergeCart = createAsyncThunk(
  "cart/mergeCart",
  async ({ guestId, user }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/merge`,
        {
          guestId,
          user,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// ======================
// SLICE
// ======================

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    cart: {
      products: [],
      totalPrice: 0,
    },

    loading: false,
    error: null,
  },

  reducers: {
    clearCart: (state) => {
      state.cart = {
        products: [],
        totalPrice: 0,
      };

      // Remove all cart-related keys
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("cart_")) {
          localStorage.removeItem(key);
        }
      });
    },
  },

  extraReducers: (builder) => {
    builder

      // ======================
      // FETCH CART
      // ======================

      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;

        state.cart = action.payload;

        saveCartToStorage(
          action.payload,
          action.meta.arg.userId,
          action.meta.arg.guestId
        );
      })

      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload?.message || "Failed to fetch cart";
      })

      // ======================
      // ADD TO CART
      // ======================

      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;

        state.cart = action.payload;

        saveCartToStorage(
          action.payload,
          action.meta.arg.userId,
          action.meta.arg.guestId
        );
      })

      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload?.message || "Failed to add to cart";
      })

      // ======================
      // UPDATE CART ITEM
      // ======================

      .addCase(updateCartItemQuantity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateCartItemQuantity.fulfilled, (state, action) => {
        state.loading = false;

        state.cart = action.payload;

        saveCartToStorage(
          action.payload,
          action.meta.arg.userId,
          action.meta.arg.guestId
        );
      })

      .addCase(updateCartItemQuantity.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload?.message || "Failed to update item quantity";
      })

      // ======================
      // REMOVE FROM CART
      // ======================

      .addCase(removeFromCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.loading = false;

        state.cart = action.payload;

        saveCartToStorage(
          action.payload,
          action.meta.arg.userId,
          action.meta.arg.guestId
        );
      })

      .addCase(removeFromCart.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload?.message || "Failed to remove item";
      })

      // ======================
      // MERGE CART
      // ======================

      .addCase(mergeCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(mergeCart.fulfilled, (state, action) => {
        state.loading = false;

        state.cart = action.payload;

        saveCartToStorage(action.payload, action.meta.arg.user._id, null);
      })

      .addCase(mergeCart.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload?.message || "Failed to merge cart";
      });
  },
});

export const { clearCart } = cartSlice.actions;

export default cartSlice.reducer;
