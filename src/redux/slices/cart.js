import { createSlice } from '@reduxjs/toolkit';
import { cartApi } from '../../mocks/cart';

const initialState = {
  items: [],
  cartCount: 0,
  totals: {
    totalAmount: 0,
    deliveryCharge: 0,
    totalNeedToPay: 0,
    net_advance_booking_amount: 0
  },
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setCartData: (state, action) => {
      const { items, totals } = action.payload;
      state.items = items || [];
      state.cartCount = items ? items.length : 0;
      state.totals = totals || {
        totalAmount: 0,
        deliveryCharge: 0,
        totalNeedToPay: 0,
        net_advance_booking_amount: 0,
      };
      state.loading = false;
      state.error = null;
    },
    updateCartCount: (state, action) => {
      state.cartCount = action.payload;
    },
    clearCart: (state) => {
      state.items = [];
      state.cartCount = 0;
      state.totals = {
        totalAmount: 0,
        deliveryCharge: 0,
        totalNeedToPay: 0,
      };
      state.error = null;
    },
  },
});

export const { setLoading, setError, setCartData, updateCartCount, clearCart } = cartSlice.actions;

// Thunk actions
export const fetchCartData = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const data = await cartApi.getCartByUserId();
    console.log("cartData",data);
    if (data && data.data) {
      dispatch(setCartData({
        items: data.data,
        totals: {
          totalAmount: data.totalAmount || 0,
          deliveryCharge: data.deliveryCharge || 0,
          totalNeedToPay: data.totalNeedToPay || 0,
          net_advance_booking_amount: data.net_advance_booking_amount || 0,
        }
      }));
    } else {
      dispatch(setCartData({
        items: [],
        totals: {
          totalAmount: 0,
          deliveryCharge: 0,
          totalNeedToPay: 0,
          net_advance_booking_amount: 0,
        }
      }));
    }
  } catch (error) {
    console.error('Error fetching cart data:', error);
    dispatch(setError(error.message || 'Failed to fetch cart data'));
  }
};

export const addToCart = (productData) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const result = await cartApi.addToCart(productData);
    
    if (result && result.success) {
      // Refresh cart data after adding item
      dispatch(fetchCartData());
    } else {
      dispatch(setError(result?.error?.msg || 'Failed to add item to cart'));
    }
  } catch (error) {
    console.error('Error adding to cart:', error);
    dispatch(setError(error.message || 'Failed to add item to cart'));
  }
};

export const updateCartQuantity = (cartId, quantity) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const result = await cartApi.updateCartQuantity({ cartId, quantity });
    
    if (result && result.success) {
      // Refresh cart data after updating quantity
      dispatch(fetchCartData());
    } else {
      dispatch(setError(result?.error?.msg || 'Failed to update quantity'));
    }
  } catch (error) {
    console.error('Error updating cart quantity:', error);
    dispatch(setError(error.message || 'Failed to update quantity'));
  }
};

export const removeFromCart = (cartId) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const result = await cartApi.deleteProductFromCart({ cartId });
    
    if (result && result.success) {
      // Refresh cart data after removing item
      dispatch(fetchCartData());
    } else {
      dispatch(setError(result?.error?.msg || 'Failed to remove item from cart'));
    }
  } catch (error) {
    console.error('Error removing from cart:', error);
    dispatch(setError(error.message || 'Failed to remove item from cart'));
  }
};

export default cartSlice.reducer; 