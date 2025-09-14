import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiCall, API_URL_CONFIG } from '../../config/env';

// Helper function to transform API data to app format
const transformCategoryData = (apiData) => {
  if (!apiData) return [];

  // Handle different API response structures
  let categoriesArray = [];

  // If it's the actual API response with data wrapper
  if (apiData.data && Array.isArray(apiData.data)) {
    categoriesArray = apiData.data;
  }
  // If it's already an array
  else if (Array.isArray(apiData)) {
    categoriesArray = apiData;
  }
  // If it's a single object, wrap it in array
  else if (apiData && typeof apiData === 'object') {
    categoriesArray = [apiData];
  }

  // Transform the data to match our app's expected format
  return categoriesArray.map(category => ({
    id: category._id || category.id,
    name: category.categoryTitle || category.name || category.title,
    image: category.logo || category.image,
    parentCat: category.parentCat || category.parentCategory || category.parent_id,
    // Keep original data for reference
    originalData: category
  }));
};

// Helper function to filter sub-categories by parent category
const filterSubcategoriesByParent = (subcategories, parentCategoryId) => {
  if (!subcategories || !parentCategoryId) return subcategories;

  return subcategories.filter(subcategory =>
    subcategory.parentCat === parentCategoryId
  );
};

// Async thunk for fetching active categories
export const fetchActiveCategories = createAsyncThunk(
  'category/fetchActiveCategories',
  async (_, { rejectWithValue }) => {
    // console.log('🚀 Redux: fetchActiveCategories started...');
    // console.log('🔗 Redux: Using API URL:', API_URL_CONFIG);
    try {
      // Try POST method first (as per Swagger documentation)
      // console.log('📡 Redux: Trying POST method for active categories...');
      const response = await apiCall('/category/get-active-categories', 'POST');
      // console.log('✅ Redux: Active categories API response (POST):', response);
      // console.log('Response type:', typeof response);
      // console.log('Response has data:', !!response?.data);
      // console.log('Response data length:', response?.data?.length || 0);
      return response;
    } catch (error) {
      console.log('❌ Redux: POST method failed:', error.message);
      console.log('🔄 Redux: Trying GET method as fallback...');
      try {
        // Fallback to GET method (as per integration documentation)
        const response = await apiCall('/category/get-active-categories', 'GET');
        // console.log('✅ Redux: Active categories API response (GET):', response);
        // console.log('Response type:', typeof response);
        // console.log('Response has data:', !!response?.data);
        // console.log('Response data length:', response?.data?.length || 0);
        return response;
      } catch (getError) {
        console.log('❌ Redux: GET method also failed:', getError.message);
        console.log('❌ Redux: Both POST and GET methods failed, using mock data as fallback');
        
        // Return mock data as fallback
        const mockData = {
          data: [
            {
              _id: "5f75b913d31224366c655d9f",
              categoryTitle: "Fancy Dress",
              logo: null,
              parentCat: null
            },
            {
              _id: "5f75b913d31224366c655d9e",
              categoryTitle: "Party Wear",
              logo: null,
              parentCat: null
            },
            {
              _id: "5f75b913d31224366c655d9d",
              categoryTitle: "Casual Wear",
              logo: null,
              parentCat: null
            }
          ]
        };
        
        return mockData;
      }
    }
  }
);

// Async thunk for fetching active sub-categories
export const fetchActiveSubCategories = createAsyncThunk(
  'category/fetchActiveSubCategories',
  async (lmt = "all", { rejectWithValue }) => {
    try {
      // Try POST method first (as per API documentation)
      // console.log('Trying POST method for active sub-categories...');
      const body = { lmt };
      const response = await apiCall('/category/get-active-sub-categories', 'POST', body);
      // console.log('Active sub-categories API response (POST):', response);
      return response;
    } catch (error) {
      console.log('POST method failed, trying GET method...');
      try {
        // Fallback to GET method (for backward compatibility)
        const response = await apiCall(`/category/get-active-sub-categories?lmt=${lmt}`, 'GET');
        // console.log('Active sub-categories API response (GET):', response);
        return response;
      } catch (getError) {
        console.log('Both POST and GET methods failed');
        return rejectWithValue(`POST failed: ${error.message}, GET failed: ${getError.message}`);
      }
    }
  }
);

// Async thunk for fetching categories and sub-categories combined
export const fetchCategoriesSubcategories = createAsyncThunk(
  'category/fetchCategoriesSubcategories',
  async (_, { rejectWithValue, dispatch }) => {
    try {

      // First, check if the API server is reachable
      try {
        const healthCheck = await fetch(`${API_URL_CONFIG}/health`, {
          method: 'GET',
          timeout: 5000
        });
      } catch (healthError) {
        console.log('❌ API server health check failed:', healthError.message);
        console.log('This suggests the API server might be down or unreachable');
      }

      // First, try the combined endpoint
      try {
        const response = await apiCall('/category/get-categories-subcategories', 'POST');
        return response;
      } catch (combinedError) {
        console.log('❌ Combined endpoint failed:', combinedError.message);
        console.log('Combined endpoint error details:', {
          name: combinedError.name,
          message: combinedError.message,
          stack: combinedError.stack
        });

        // Fallback: Fetch categories and subcategories separately
        try {
          // console.log('🔄 Trying fallback: individual endpoints...');
          // console.log('Fetching categories separately...');
          const categoriesResponse = await apiCall('/category/get-active-categories', 'POST');
          // console.log('✅ Categories response:', categoriesResponse);

          // console.log('Fetching subcategories separately...');
          const subcategoriesResponse = await apiCall('/category/get-active-sub-categories', 'POST', { lmt: "all" });
          // console.log('✅ Subcategories response:', subcategoriesResponse);

          // Combine the responses to match the expected format
          const combinedData = {
            data: [
              ...(categoriesResponse?.data || categoriesResponse || []),
              ...(subcategoriesResponse?.data || subcategoriesResponse || [])
            ],
            type: "get_active_categories_subcategories",
            source: "fallback_individual_apis"
          };

          // console.log('✅ Combined fallback data successful:', combinedData);
          return combinedData;

        } catch (fallbackError) {
          console.log('❌ Fallback individual endpoints also failed:', fallbackError.message);
          console.log('Fallback error details:', {
            name: fallbackError.name,
            message: fallbackError.message,
            stack: fallbackError.stack
          });

          // Try GET methods as last resort
          try {
            const categoriesGetResponse = await apiCall('/category/get-active-categories', 'GET');

            const subcategoriesGetResponse = await apiCall('/category/get-active-sub-categories?lmt=all', 'GET');

            const combinedGetData = {
              data: [
                ...(categoriesGetResponse?.data || categoriesGetResponse || []),
                ...(subcategoriesGetResponse?.data || subcategoriesGetResponse || [])
              ],
              type: "get_active_categories_subcategories",
              source: "fallback_get_methods"
            };

            return combinedGetData;

          } catch (getError) {
            console.log('❌ All methods failed:', getError.message);
            console.log('GET error details:', {
              name: getError.name,
              message: getError.message,
              stack: getError.stack
            });

            // Provide more detailed error information
            const detailedError = {
              message: 'All API methods failed',
              details: {
                combined: combinedError.message,
                fallback: fallbackError.message,
                get: getError.message
              },
              suggestions: [
                'Check if the API server is running',
                'Verify the API URL is correct',
                'Check your internet connection',
                'Try using a different network',
                'Check if there are any firewall restrictions'
              ]
            };

            throw new Error(JSON.stringify(detailedError));
          }
        }
      }
    } catch (error) {
      //console.error('❌ Final error in fetchCategoriesSubcategories:', error);
   

      // Try to parse detailed error if it's JSON
      let errorMessage = error.message;
      try {
        const parsedError = JSON.parse(error.message);
        if (parsedError.details) {
          errorMessage = `${parsedError.message}\n\nDetails:\n- Combined: ${parsedError.details.combined}\n- Fallback: ${parsedError.details.fallback}\n- GET: ${parsedError.details.get}\n\nSuggestions:\n${parsedError.suggestions.map(s => `- ${s}`).join('\n')}`;
        }
      } catch (parseError) {
        // If parsing fails, use original error message
      }

      return rejectWithValue(errorMessage);
    }
  }
);

// Async thunk for fetching sub-categories by category ID
export const fetchSubcategoriesById = createAsyncThunk(
  'category/fetchSubcategoriesById',
  async (categoryId, { rejectWithValue }) => {
    try {
      const body = { category_id: categoryId };
      const response = await apiCall('/category/get-subcategories-by-id', 'POST', body);
      return { categoryId, data: response };
    } catch (error) {
      return rejectWithValue({ categoryId, error: error.message });
    }
  }
);

const initialState = {
  categories: [],
  subCategories: [],
  categoriesSubcategories: null,
  subcategoriesByCategory: {},
  selectedCategory: null,
  selectedSubCategory: null,
  loading: false,
  subCategoriesLoading: false,
  combinedLoading: false,
  subcategoriesByIdLoading: false,
  error: null,
  subCategoriesError: null,
  combinedError: null,
  subcategoriesByIdError: null,
};

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      console.log('🔧 Redux: Setting selected category:', action.payload);
      state.selectedCategory = action.payload;
    },
    setSelectedSubCategory: (state, action) => {
      console.log('🔧 Redux: Setting selected subcategory:', action.payload);
      state.selectedSubCategory = action.payload;
    },
    clearErrors: (state) => {
      state.error = null;
      state.subCategoriesError = null;
      state.combinedError = null;
      state.subcategoriesByIdError = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch active categories
    builder
      .addCase(fetchActiveCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
        console.log('Fetching active categories - pending');
      })
      .addCase(fetchActiveCategories.fulfilled, (state, action) => {
        state.loading = false;
        console.log('✅ Fetching active categories - fulfilled');
        console.log('Raw payload:', action.payload);
        console.log('Payload type:', typeof action.payload);
        console.log('Payload has data:', !!action.payload?.data);

        // Store only the data array from the API response
        const categoriesData = action.payload?.data || action.payload;
        console.log('Categories data to store:', categoriesData);
        console.log('Categories data type:', typeof categoriesData);
        console.log('Categories data length:', categoriesData?.length || 0);

        state.categories = categoriesData;
        console.log('✅ Categories stored in state:', state.categories);
        console.log('State categories length:', state.categories?.length || 0);
      })
      .addCase(fetchActiveCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log('❌ Fetching active categories - rejected');
        console.log('Error payload:', action.payload);
        console.log('Error type:', typeof action.payload);
        console.log('Full action:', action);
      })

    // Fetch active sub-categories
    builder
      .addCase(fetchActiveSubCategories.pending, (state) => {
        state.subCategoriesLoading = true;
        state.subCategoriesError = null;
      })
      .addCase(fetchActiveSubCategories.fulfilled, (state, action) => {
        state.subCategoriesLoading = false;
        console.log('Fetching active sub-categories - fulfilled');
        console.log('Raw payload:', action.payload);
        // Store only the data array from the API response
        const subCategoriesData = action.payload?.data || action.payload;
        console.log('Sub-categories data to store:', subCategoriesData);
        state.subCategories = subCategoriesData;
        console.log('Sub-categories stored in state:', state.subCategories);
      })
      .addCase(fetchActiveSubCategories.rejected, (state, action) => {
        state.subCategoriesLoading = false;
        state.subCategoriesError = action.payload;
      })

    // Fetch categories and sub-categories combined
    builder
      .addCase(fetchCategoriesSubcategories.pending, (state) => {
        state.combinedLoading = true;
        state.combinedError = null;
      })
      .addCase(fetchCategoriesSubcategories.fulfilled, (state, action) => {
        state.combinedLoading = false;
        state.categoriesSubcategories = action.payload;
      })
      .addCase(fetchCategoriesSubcategories.rejected, (state, action) => {
        state.combinedLoading = false;
        state.combinedError = action.payload;
      })

    // Fetch sub-categories by category ID
    builder
      .addCase(fetchSubcategoriesById.pending, (state) => {
        state.subcategoriesByIdLoading = true;
        state.subcategoriesByIdError = null;
      })
      .addCase(fetchSubcategoriesById.fulfilled, (state, action) => {
        state.subcategoriesByIdLoading = false;
        const { categoryId, data } = action.payload;
        state.subcategoriesByCategory[categoryId] = data;
      })
      .addCase(fetchSubcategoriesById.rejected, (state, action) => {
        state.subcategoriesByIdLoading = false;
        state.subcategoriesByIdError = action.payload?.error || action.payload;
      });
  },
});

export const { setSelectedCategory, setSelectedSubCategory, clearErrors } = categorySlice.actions;
export default categorySlice.reducer; 