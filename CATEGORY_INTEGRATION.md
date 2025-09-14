# Category API Integration Documentation

This document outlines the integration of category-related APIs into the React Native app.

## API Endpoints

### 1. GET `/category/get-active-categories`
**Purpose**: Fetch all active categories
**Method**: GET
**Response Structure**:
```json
{
  "data": [
    {
      "_id": "category_id",
      "categoryTitle": "Category Name",
      "logo": "image_url",
      "parentCat": null
    }
  ]
}
```

### 2. GET `/category/get-active-sub-categories`
**Purpose**: Fetch all active sub-categories
**Method**: GET
**Parameters**: 
- `lmt` (optional): Limit number of results (default: "all")
**Response Structure**:
```json
{
  "data": [
    {
      "_id": "subcategory_id",
      "categoryTitle": "Sub-category Name",
      "logo": "image_url",
      "parentCat": "parent_category_id"
    }
  ]
}
```

### 3. POST `/category/get-categories-subcategories`
**Purpose**: Fetch all active categories and sub-categories in a single API call
**Method**: POST
**Response Structure**:
```json
{
  "data": [
    {
      "_id": "61a5b6de64a477175b1d23be",
      "categoryTitle": "Accessories",
      "logo": "IMAGE-1663396616913.webp",
      "parentCat": null
    },
    {
      "_id": "5f76ae7e61122d1422224348",
      "categoryTitle": "Adults",
      "parentCat": "5f75b8bad31224366c655d9e",
      "logo": "IMAGE-1601613438897.jpeg"
    }
  ],
  "type": "get_active_categories_subcategories"
}
```

**Important**: This API returns a single array containing both categories and sub-categories mixed together:
- **Categories** have `parentCat: null`
- **Sub-categories** have `parentCat: "some_category_id"`

### 4. POST `/category/get-subcategories-by-id`
**Purpose**: Fetch sub-categories for a specific category
**Method**: POST
**Request Body**:
```json
{
  "category_id": "5f75b913d31224366c655d9f"
}
```
**Response Structure**:
```json
{
  "data": {
    "status": 1,
    "_id": "5f75b913d31224366c655d9f",
    "categoryTitle": "Fancy Dress",
    "logo": "IMAGE-1663396754034.webp",
    "createdAt": "2020-10-01T11:10:11.051Z",
    "__v": 0,
    "parentCat": null,
    "sub_categories": [
      {
        "status": 1,
        "_id": "5f76aecf61122d1422224349",
        "categoryTitle": "Mythological",
        "description": "Available Dresses: Raja Ram, Vanvasi Ram, Laxman, Bharat, Shatrughan, Krishna, Hanuman Ji, Sita Maa, Radha, Ravan, Shiv, Parvati, Ganesh, Kartikey etc.",
        "parentCat": "5f75b913d31224366c655d9f",
        "logo": "IMAGE-1663397152887.webp",
        "createdAt": "2020-10-02T04:38:39.528Z",
        "__v": 0,
        "parent_category_name": "Fancy Dress"
      }
    ]
  },
  "type": "get_sub_categories_by_id",
  "success": true
}
```

**Important**: This API returns the parent category information along with its sub-categories in the `sub_categories` array.

## Data Transformation

The app transforms API data to match the expected format:

```javascript
// Transform API data to app format
const transformCategoryData = (apiData) => {
  if (!apiData) return [];
  
  let categoriesArray = [];
  
  // Handle different API response structures
  if (apiData.data && Array.isArray(apiData.data)) {
    categoriesArray = apiData.data;
  } else if (Array.isArray(apiData)) {
    categoriesArray = apiData;
  } else if (apiData && typeof apiData === 'object') {
    categoriesArray = [apiData];
  }
  
  return categoriesArray.map(category => ({
    id: category._id || category.id,
    name: category.categoryTitle || category.name || category.title,
    image: category.logo || category.image,
    parentCat: category.parentCat || category.parentCategory || category.parent_id,
    originalData: category
  }));
};
```

## Subcategories by ID Response Extraction

For the subcategories by ID API, the app extracts sub-categories from the nested structure:

```javascript
const extractSubcategoriesFromResponse = (apiResponse) => {
  if (!apiResponse) return [];
  
  // Handle the new API response structure
  if (apiResponse.data && apiResponse.data.sub_categories && Array.isArray(apiResponse.data.sub_categories)) {
    return apiResponse.data.sub_categories;
  }
  
  // Fallback to old structure
  if (apiResponse.data && Array.isArray(apiResponse.data)) {
    return apiResponse.data;
  }
  
  if (Array.isArray(apiResponse)) {
    return apiResponse;
  }
  
  return [];
};
```

## Categories and Sub-categories Separation

For the combined API (`/category/get-categories-subcategories`), the app separates categories from sub-categories:

```javascript
const separateCategoriesAndSubcategories = (combinedData) => {
  if (!combinedData || !Array.isArray(combinedData)) {
    return { categories: [], subCategories: [] };
  }

  const categories = [];
  const subCategories = [];

  combinedData.forEach(item => {
    const transformedItem = {
      id: item._id || item.id,
      name: item.categoryTitle || item.name || item.title,
      image: item.logo || item.image,
      parentCat: item.parentCat || item.parentCategory || item.parent_id,
      originalData: item
    };

    // If parentCat is null or undefined, it's a main category
    if (!item.parentCat && item.parentCat !== null) {
      categories.push(transformedItem);
    } else {
      subCategories.push(transformedItem);
    }
  });

  return { categories, subCategories };
};
```

## Redux State Management

### State Structure
```javascript
const initialState = {
  categories: [],                    // From separate categories API
  subCategories: [],                // From separate sub-categories API
  categoriesSubcategories: null,    // From combined API
  subcategoriesByCategory: {},      // Cache for sub-categories by category ID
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
```

### Async Thunks
1. `fetchActiveCategories()` - Fetches main categories
2. `fetchActiveSubCategories(lmt)` - Fetches all sub-categories
3. `fetchCategoriesSubcategories()` - Fetches combined data
4. `fetchSubcategoriesById(categoryId)` - Fetches sub-categories for specific category

## Component Implementation

### Data Loading Priority
The CategoryScreen component uses the following priority for data:

1. **Combined API data** (most efficient)
2. **Separate API data** (fallback)
3. **Fallback mock data** (if APIs fail)

### Sub-categories Filtering
When a category is selected, the app tries to get sub-categories in this order:

1. **Specific API call** (`/category/get-subcategories-by-id` with POST body)
2. **Filter from combined data** by `parentCat`
3. **Filter from general sub-categories** by `parentCat`
4. **Fallback data**

```javascript
const getSubcategoriesForSelectedCategory = () => {
  // First, try to get from subcategoriesByCategory (specific to category ID)
  if (subcategoriesByCategory[selectedCategoryId]) {
    const subcategoriesData = extractSubcategoriesFromResponse(subcategoriesByCategory[selectedCategoryId]);
    const transformedSubcategories = transformCategoryData(subcategoriesData);
    if (transformedSubcategories.length > 0) {
      return transformedSubcategories;
    }
  }
  
  // Then, try to filter from combined subcategories by parent category
  if (combinedSubCategories.length > 0) {
    const filteredSubcategories = filterSubcategoriesByParent(combinedSubCategories, selectedCategoryId);
    if (filteredSubcategories.length > 0) {
      return filteredSubcategories;
    }
  }
  
  // Then, try to filter from general subcategories by parent category
  if (transformedSubCategories.length > 0) {
    const filteredSubcategories = filterSubcategoriesByParent(transformedSubCategories, selectedCategoryId);
    if (filteredSubcategories.length > 0) {
      return filteredSubcategories;
    }
  }
  
  // Finally, fallback data
  return fallbackSubcategories;
};
```

## Error Handling

### Loading States
- `combinedLoading`: When fetching combined data
- `subcategoriesByIdLoading`: When fetching sub-categories for specific category
- `subCategoriesLoading`: When fetching all sub-categories

### Error States
- `combinedError`: Error from combined API
- `subcategoriesByIdError`: Error from sub-categories by ID API
- `subCategoriesError`: Error from sub-categories API

### Retry Mechanism
Users can retry failed API calls through the UI.

## Performance Optimizations

### Caching
- Sub-categories by category ID are cached in `subcategoriesByCategory`
- Combined data is cached in `categoriesSubcategories`

### Smart Data Extraction
- Uses combined API when available for better performance
- Falls back to separate APIs if needed
- Transforms data only when necessary

### Dynamic Loading
- Sub-categories are loaded on-demand when a category is selected
- Prevents unnecessary API calls

## Usage Examples

### Basic Category Loading
```javascript
import { useDispatch, useSelector } from 'react-redux';
import { fetchActiveCategories } from '../redux/slices/category';

const MyComponent = () => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector(state => state.category);

  useEffect(() => {
    dispatch(fetchActiveCategories());
  }, [dispatch]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return <CategoryList categories={categories} />;
};
```

### Combined Data Loading
```javascript
import { fetchCategoriesSubcategories } from '../redux/slices/category';

const MyComponent = () => {
  const dispatch = useDispatch();
  const { categoriesSubcategories, combinedLoading } = useSelector(state => state.category);

  useEffect(() => {
    dispatch(fetchCategoriesSubcategories());
  }, [dispatch]);

  // Extract and separate categories from combined data
  const { categories, subCategories } = extractDataFromCombined();
};
```

### Sub-categories by Category
```javascript
import { fetchSubcategoriesById } from '../redux/slices/category';

const MyComponent = () => {
  const dispatch = useDispatch();
  const { subcategoriesByCategory } = useSelector(state => state.category);

  const handleCategorySelect = (categoryId) => {
    dispatch(fetchSubcategoriesById(categoryId));
  };

  const getSubcategories = (categoryId) => {
    const response = subcategoriesByCategory[categoryId];
    if (response) {
      return extractSubcategoriesFromResponse(response);
    }
    return [];
  };
};
```

## Environment Configuration

The API base URL is configured in `src/config/env.js`:
```javascript
export const API_BASE_URL = 'https://d4dramadresses.com:8000';
```

## Testing

### Mock Data
Fallback data is provided for testing and offline scenarios:
- `fallbackCategories`: Sample categories
- `fallbackSubcategories`: Sample sub-categories

### Error Scenarios
The app handles various error scenarios:
- Network errors
- API errors (400, 404, 500)
- Empty responses
- Malformed data

## Future Enhancements

1. **Offline Support**: Cache API responses for offline usage
2. **Pagination**: Support for large category lists
3. **Search**: Add search functionality for categories
4. **Favorites**: Allow users to favorite categories
5. **Analytics**: Track category interactions 