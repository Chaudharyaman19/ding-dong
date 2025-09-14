import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiCall, API_URL_CONFIG } from '../../config/env';

// Async thunk for fetching products with filters
export const fetchProductsWithFilters = createAsyncThunk(
  'product/fetchProductsWithFilters',
  async (filterParams, { rejectWithValue }) => {
    console.log('🔍 [ProductSlice] Fetching products with filters:-----');
    try {
      console.log('🔍 [ProductSlice] Fetching products with filters:', filterParams);
      // Prepare the request body according to swagger documentation
      const requestBody = {
        page: filterParams.page || 1,
        perPage: filterParams.perPage || 10,
        ...filterParams
      };

      // Remove undefined values
      Object.keys(requestBody).forEach(key => {
        if (requestBody[key] === undefined || requestBody[key] === null) {
          delete requestBody[key];
        }
      });

      
      const response = await apiCall('/product/get-products', 'POST', requestBody);
      console.log('✅ [ProductSlice] Fetching products with response:', response);
      // Handle different response formats
      if (response && (response.data || response.allData || Array.isArray(response))) {
        return response;
      } else {
        return rejectWithValue('Invalid response format');
      }
    } catch (error) {
      //console.error('❌ [ProductSlice] Error fetching products:', error);
      return rejectWithValue(error.message || 'Failed to fetch products');
    }
  }
);

// Async thunk for fetching home page products (separate from filtered products)
export const fetchHomeProducts = createAsyncThunk(
  'product/fetchHomeProducts',
  async (params = {}, { rejectWithValue }) => {
    try {
      
      // Prepare the request body for home page (basic products without filters)
      const requestBody = {
        page: params.page || 1,
        perPage: params.perPage || 10,
        productSoldIndividually: "0" // Default to rental products for home page
      };

      
      const response = await apiCall('/product/get-products', 'POST', requestBody);
      console.log('🏠 [ProductSlice] Fetching home products with response:', response);
      // Handle different response formats
      if (response && (response.data || response.allData || Array.isArray(response))) {
        return response;
      } else {
        return rejectWithValue('Invalid response format');
      }
    } catch (error) {
      //console.error('❌ [ProductSlice] Error fetching home products:', error);
      return rejectWithValue(error.message || 'Failed to fetch home products');
    }
  }
);

const initialState = {
  products: [],
  filteredProducts: [],
  homeProducts: [], // Separate state for home page products
  loading: false,
  error: null,
  currentFilters: {},
  pagination: {
    page: 1,
    perPage: 10,
    total: 0,
    hasMore: true
  }
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setCurrentFilters: (state, action) => {
      state.currentFilters = { ...state.currentFilters, ...action.payload };
    },
    clearFilters: (state) => {
      state.currentFilters = {};
      state.filteredProducts = [];
    },
    clearProducts: (state) => {
      state.products = [];
      state.filteredProducts = [];
      state.pagination = {
        page: 1,
        perPage: 10,
        total: 0,
        hasMore: true
      };
    },
    setProducts: (state, action) => {
      state.products = action.payload;
      state.filteredProducts = action.payload;
    },
    setHomeProducts: (state, action) => {
      state.homeProducts = action.payload;
    },
    clearHomeProducts: (state) => {
      state.homeProducts = [];
    },
    updatePagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsWithFilters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsWithFilters.fulfilled, (state, action) => {
        state.loading = false;
        // console.log('✅ [ProductSlice] Products fetched successfully:', action.payload);
        
        // Handle different response formats
        let productsData = [];
        let paginationData = null;
        
        if (action.payload.data && action.payload.data.allData) {
          productsData = action.payload.data.allData;
          paginationData = action.payload.data.pagination;
        } else if (action.payload.allData) {
          productsData = action.payload.allData;
          paginationData = action.payload.pagination;
        } else if (Array.isArray(action.payload.data)) {
          productsData = action.payload.data;
        } else if (Array.isArray(action.payload)) {
          productsData = action.payload;
        }
        
        // Update products and filtered products
        state.products = productsData;
        state.filteredProducts = productsData;
        
        // Update pagination if available
        if (paginationData) {
          state.pagination = {
            ...state.pagination,
            ...paginationData
          };
        }
        
        // console.log('📊 [ProductSlice] Products updated:', productsData.length);
        // console.log('📊 [ProductSlice] Products data:', productsData);
      })
      .addCase(fetchProductsWithFilters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        //console.error('❌ [ProductSlice] Failed to fetch products:', action.payload);
      })
      // Home products reducers
      .addCase(fetchHomeProducts.pending, (state) => {
        state.loading = false; // Don't affect main loading state
        state.error = null;
      })
      .addCase(fetchHomeProducts.fulfilled, (state, action) => {
        // console.log('✅ [ProductSlice] Home products fetched successfully:', action.payload);
        
        // Handle different response formats for home products
        let productsData = [];
        
        if (action.payload.data && action.payload.data.allData) {
          productsData = action.payload.data.allData;
        } else if (action.payload.allData) {
          productsData = action.payload.allData;
        } else if (Array.isArray(action.payload.data)) {
          productsData = action.payload.data;
        } else if (Array.isArray(action.payload)) {
          productsData = action.payload;
        }
        
        // Update only home products, don't affect main products
        state.homeProducts = productsData;
        
        // console.log('🏠 [ProductSlice] Home products updated:', productsData.length);
      })
      .addCase(fetchHomeProducts.rejected, (state, action) => {
        state.error = action.payload;
        //console.error('❌ [ProductSlice] Failed to fetch home products:', action.payload);
      });
  }
});

export const { 
  setCurrentFilters, 
  clearFilters, 
  clearProducts, 
  setProducts, 
  setHomeProducts,
  clearHomeProducts,
  updatePagination 
} = productSlice.actions;

export default productSlice.reducer; 