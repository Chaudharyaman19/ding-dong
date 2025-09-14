import { createSlice } from '@reduxjs/toolkit';
import { wishlistApi } from '../../mocks/wishlist';
const getWishlist = wishlistApi.getWishlist.bind(wishlistApi);

const initialState = {
  wishlistItems: [],
  loading: false,
  error: null
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setWishlistItems: (state, action) => {
      state.wishlistItems = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    addToWishlist: (state, action) => {
      state.wishlistItems.push(action.payload);
    },
    removeFromWishlist: (state, action) => {
      state.wishlistItems = state.wishlistItems.filter(
        item => item._id !== action.payload
      );
    },
    clearWishlist: (state) => {
      state.wishlistItems = [];
      state.error = null;
    }
  }
});

export const {
  setWishlistItems,
  setLoading,
  setError,
  addToWishlist,
  removeFromWishlist,
  clearWishlist
} = wishlistSlice.actions;

export const getWishlistItems = () => async (dispatch, getState) => {
  try {
    dispatch(setLoading(true));
    const state = getState();
    const user = state.auth?.user || state.auth;
    let userId = user?._id || user?.id;
    let token = user?.token;

    // Inject fallback for testing if not authenticated
    if (!userId || !token) {
      // Use values from provided token
      userId = '686e45ce5546d361f117210f';
      token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODZlNDVjZTU1NDZkMzYxZjExNzIxMGYiLCJlbWFpbCI6ImFua2l0NTZAZ21haWwuY29tIiwicm9sZV90eXBlIjpbInN0cmluZyJdLCJpYXQiOjE3NTIwNTcyOTQsImV4cCI6MTc2NzYwOTI5NCwiaXNzIjoic2hvcHBpbmdBcHBDSVNJTkRldmVsb3BtZW50SW5kb3JlIn0.qW2Fc_SDQnMsnnuYAhSs-yxMmXZPwxDpy3sElYsJ84U';
    }

    const result = await getWishlist(userId, token);
    if (result && result.success) {
      dispatch(setWishlistItems(result.favProducts));
      return true;
    } else {
      dispatch(setError('Failed to fetch wishlist items'));
      return false;
    }
  } catch (error) {
    dispatch(setError(error.message || 'Failed to fetch wishlist items'));
    return false;
  }
};

export default wishlistSlice.reducer; 