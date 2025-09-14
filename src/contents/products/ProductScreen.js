import React, {
  useEffect,
  useState
} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Platform,
  ScrollView
} from 'react-native';
import Toast from 'react-native-toast-message';
import {
  useNavigation,
  useRoute,
  useFocusEffect
} from '@react-navigation/native';
import {
  useDispatch,
  useSelector
} from 'react-redux';
import SortDrawer from '../../components/productDrawers/SortDrawer';
import AgeDrawer from '../../components/productDrawers/AgeDrawer';
import ProductDrawer from '../../components/productDrawers/ProductDrawer';
import FilterDrawer from '../../components/productDrawers/FilterDrawer';
import {
  Text
} from '../../components/Theme';
import Icon from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import CartIcon from '../../assets/icons/cart.svg';
import HeaderSection from '../../components/header/HederSection';
import SortIcon from '../../assets/icons/sort2.svg';
import SortIcon2 from '../../assets/icons/sort3.svg';
import {
  productApi
} from '../../mocks/product';
import {
  categoryApi,
  getCategories
} from '../../mocks/category';
import {
  API_URL_CONFIG
} from '../../config/env';
import {
  cartApi
} from '../../mocks/cart';
import {
  wishlistApi
} from '../../mocks/wishlist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  fetchProductsWithFilters
} from '../../redux/slices/product';
import {
  fetchActiveCategories,
  fetchActiveSubCategories
} from '../../redux/slices/category';
import LoaderDesign from '../../components/loader/LoaderDesign';

const {
  width
} = Dimensions.get('window');

// Calculate responsive sizes based on screen dimensions
const responsiveSize = (size) => {
  const scale = width / 375; // 375 is standard iPhone width
  return size * scale;
};

const BASE_IMAGE_URL = `${API_URL_CONFIG}/uploads/`;


const ProductScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const searchTerm = route.params?.searchTerm;
  const subcategoryId = route.params?.subcategoryId;
  const subcategoryName = route.params?.subcategoryName;
  const category = searchTerm || subcategoryName || route.params?.categoryId || 'Products';

  // Redux state for products
  const {
    products,
    filteredProducts,
    loading,
    error
  } = useSelector((state) => state?.product);

  // Redux state for categories
  const {
    categories,
    subCategories
  } = useSelector((state) => state?.category);

  // console.log("products",products);
  // console.log("filteredProducts",filteredProducts);

  // State for SortDrawer
  const [sortDrawerVisible, setSortDrawerVisible] = useState(false);
  const [selectedSort, setSelectedSort] = useState('');

  // State for AgeDrawer
  const [ageDrawerVisible, setAgeDrawerVisible] = useState(false);
  const [selectedAges, setSelectedAges] = useState([]);

  // State for ProductDrawer
  const [productDrawerVisible, setProductDrawerVisible] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);

  // State for FilterDrawer
  const [filterDrawerVisible, setFilterDrawerVisible] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({});

  // State for parent category ID
  const [parentCategoryId, setParentCategoryId] = useState(null);

  // State for cart count
  const [cartCount, setCartCount] = useState(0);

  // State for wishlist
  const [wishlistItems, setWishlistItems] = useState(new Set());

  // State for product type filter
  const [productType, setProductType] = useState('rental'); // 'rental', 'buying', or 'all'

  // Infinite scroll states
  const [currentPage, setCurrentPage] = useState(1);
  const [allProducts, setAllProducts] = useState([]);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // State for cart items
  const [cartItems, setCartItems] = useState(new Set());

  // State for rental date picker
  console.log('ProductScreen');

  const [selectedItemForRental, setSelectedItemForRental] = useState(null);

  // Fetch parent category ID based on subcategoryId
  useEffect(() => {
    console.log('ProductScreen useEffect');

    if (!subcategoryId) return;
    getCategories().then((categories) => {
      for (const cat of categories) {
        if (cat.subCategories?.some(sub => sub._id === subcategoryId)) {
          setParentCategoryId(cat?._id);
          break;
        }
      }
    });
  }, [subcategoryId]);

  // Fetch categories and subcategories on mount
  useEffect(() => {
    dispatch(fetchActiveCategories());
    dispatch(fetchActiveSubCategories());
  }, [dispatch]);

  // Fetch products with pagination
  const fetchProductsPage = async (page, append = false) => {
    // Always include subcategoryId if present
    const requestBody = {
      page: page,
      perPage: 10,
      ...(subcategoryId ? {
        product_sub_categories: [subcategoryId]
      } : {}),
      ...(parentCategoryId ? {
        product_categories: [parentCategoryId]
      } : {}),
      productSoldIndividually: productType === 'rental' ? "0" : "1",
    };

    // Add age filter if selected
    if (selectedAges.length > 0) {
      requestBody.tags = selectedAges.map(age => {
        const match = age.match(/(\d+)\s*-\s*(\d+)\s*M/i);
        if (match) {
          return `${match[1]}-${match[2]} Years`;
        }
        return age.replace('M', 'Y');
      });
    }

    // Add selected filters
    Object.keys(selectedFilters).forEach(filterTab => {
      if (selectedFilters[filterTab].length > 0) {
        if (filterTab === 'price' && selectedFilters[filterTab].length === 2) {
          requestBody.minPrice = selectedFilters[filterTab][0];
          requestBody.maxPrice = selectedFilters[filterTab][1];
        } else if (filterTab === 'category') {
          requestBody.product_categories = selectedFilters[filterTab];
        } else if (filterTab === 'subcategory') {
          requestBody.product_sub_categories = selectedFilters[filterTab];
        } else if (filterTab === 'size') {
          requestBody.productSize = selectedFilters[filterTab][0];
        } else if (filterTab === 'color') {
          if (requestBody.tags) {
            requestBody.tags = [...requestBody.tags, ...selectedFilters[filterTab]];
          } else {
            requestBody.tags = selectedFilters[filterTab];
          }
        } else if (filterTab === 'rating') {
          requestBody.ratingFilter = selectedFilters[filterTab];
        }
      }
    });

    // Add sorting if selected
    if (selectedSort) {
      if (selectedSort === 'New Arrival') {
        requestBody.product_sort = { "created_date": -1 };
      } else if (selectedSort === 'Price: Low To High') {
        requestBody.product_sort = { "regularPrice": 1 };
      } else if (selectedSort === 'Price: High To Low') {
        requestBody.product_sort = { "regularPrice": -1 };
      } else if (selectedSort === 'Top Rated') {
        // For rating, we'll sort on frontend since backend doesn't calculate avgRating
        requestBody.product_sort = { "created_date": -1 }; // Default sort, will be overridden
      } else if (selectedSort === 'Highest Discount') {
        // For discount, we'll sort on frontend since it's a lookup field
        requestBody.product_sort = { "created_date": -1 }; // Default sort, will be overridden
      }
    } else {
      // Default sorting
      requestBody.product_sort = { "created_date": -1 };
    }

    setIsFetchingMore(true);
    try {
      const action = await dispatch(fetchProductsWithFilters(requestBody));
      let productsData = [];
      const state = action.payload;
      if (state && state.allData) {
        productsData = state.allData;
      } else if (state && state.data && state.data.allData) {
        productsData = state.data.allData;
      } else if (Array.isArray(state)) {
        productsData = state;
      }

      // Apply frontend sorting for rating and discount
      if (selectedSort === 'Top Rated') {
        productsData.sort((a, b) => {
          const ratingA = a.ratingData?.[0]?.avgRating || 0;
          const ratingB = b.ratingData?.[0]?.avgRating || 0;
          return ratingB - ratingA; // Descending order
        });
      } else if (selectedSort === 'Highest Discount') {
        productsData.sort((a, b) => {
          const discountA = a.discountData?.[0]?.discountValue || 0;
          const discountB = b.discountData?.[0]?.discountValue || 0;
          return discountB - discountA; // Descending order
        });
      }

      // Apply rating filter on frontend if needed
      if (selectedFilters.rating && selectedFilters.rating.length > 0) {
        productsData = productsData.filter(product => {
          const productRating = product.ratingData?.[0]?.avgRating || 0;
          return selectedFilters.rating.some(ratingFilter => {
            if (ratingFilter === '4+ Stars') return productRating >= 4;
            if (ratingFilter === '3+ Stars') return productRating >= 3;
            if (ratingFilter === '2+ Stars') return productRating >= 2;
            if (ratingFilter === '1+ Star') return productRating >= 1;
            return true;
          });
        });
      }

      if (append) {
        setAllProducts(prev => [...prev, ...productsData]);
      } else {
        setAllProducts(productsData);
      }
      // If less than perPage, no more data
      setHasMore(productsData.length === 10);
    } catch (e) {
      setHasMore(false);
    } finally {
      setIsFetchingMore(false);
    }
  };

  // Fetch products with search term if present
  useEffect(() => {
    console.log('ProductScreen useEffect 2');

    if (searchTerm && searchTerm.length >= 3) {
      dispatch(fetchProductsWithFilters({
        page: 1,
        perPage: 20,
        search: searchTerm
      }));
      setAllProducts([]); // clear local infinite scroll state
      setCurrentPage(1);
      setHasMore(false);
    } else {
      setCurrentPage(1);
      setAllProducts([]);
      setHasMore(true);
      fetchProductsPage(1, false);
    }
    // eslint-disable-next-line
  }, [searchTerm, subcategoryId, parentCategoryId, productType, selectedAges, selectedSort, selectedFilters, dispatch]);

  // Filter products on the frontend if searchTerm is present
  let productsToShow = products;
  if (searchTerm && searchTerm.length >= 3) {
    const searchLower = searchTerm.trim().toLowerCase();
    productsToShow = products.filter(
      (item) =>
        (item.title && item.title.toLowerCase().includes(searchLower)) ||
        (item.name && item.name.toLowerCase().includes(searchLower))
    );
  }
  // console.log("products to show", productsToShow)

  // Fetch cart items on mount
  useEffect(() => {
    console.log('ProductScreen useEffect 3');
    async function fetchCartItems() {
      try {
        const res = await cartApi.getCartByUserId();
        if (res && res.data && Array.isArray(res.data)) {
          // Each cart item: res.data[i].productId (object or string)
          setCartItems(new Set(res.data.map(item => (item.productId?._id || item.productId || item._id || item.id))));
          // Update cart count
          setCartCount(res.data.length);
        }
      } catch (e) {
        // handle error if needed
      }
    }
    fetchCartItems();
  }, []);

  // Refresh cart count when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      console.log('ProductScreen useEffect 4');
      async function refreshCartCount() {
        try {
          const res = await cartApi.getCartByUserId();
          if (res && res.data && Array.isArray(res.data)) {
            setCartItems(new Set(res.data.map(item => (item.productId?._id || item.productId || item._id || item.id))));
            setCartCount(res.data.length);
          }
        } catch (e) {
          // handle error if needed
        }
      }
      refreshCartCount();
    }, [])
  );

  // Handler for loading more
  const handleLoadMore = () => {
    if (!isFetchingMore && hasMore) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchProductsPage(nextPage, true);
    }
  };




  const handleSortSelect = (option) => {
    setSelectedSort(option);
    setSortDrawerVisible(false);

    // Build the request body as before
    const requestBody = {
      page: 1,
      perPage: 10,
      ...(subcategoryId ? {
        product_sub_categories: [subcategoryId]
      } : {}),
      ...(parentCategoryId ? {
        product_categories: [parentCategoryId]
      } : {}),
      productSoldIndividually: productType === 'rental' ? "0" : "1",
    };

    // Add age filter if selected
    if (selectedAges.length > 0) {
      requestBody.tags = selectedAges.map(age => {
        const match = age.match(/(\d+)\s*-\s*(\d+)\s*M/i);
        if (match) {
          return `${match[1]}-${match[2]} Years`;
        }
        return age.replace('M', 'Y');
      });
    }

    // Add selected filters
    Object.keys(selectedFilters).forEach(filterTab => {
      if (selectedFilters[filterTab].length > 0) {
        if (filterTab === 'price' && selectedFilters[filterTab].length === 2) {
          requestBody.minPrice = selectedFilters[filterTab][0];
          requestBody.maxPrice = selectedFilters[filterTab][1];
        } else if (filterTab === 'category') {
          requestBody.product_categories = selectedFilters[filterTab];
        } else if (filterTab === 'subcategory') {
          requestBody.product_sub_categories = selectedFilters[filterTab];
        } else if (filterTab === 'size') {
          requestBody.productSize = selectedFilters[filterTab][0];
        } else if (filterTab === 'color') {
          if (requestBody.tags) {
            requestBody.tags = [...requestBody.tags, ...selectedFilters[filterTab]];
          } else {
            requestBody.tags = selectedFilters[filterTab];
          }
        } else if (filterTab === 'rating') {
          requestBody.ratingFilter = selectedFilters[filterTab];
        }
      }
    });

    // Add sorting logic using product_sort parameter
    if (option === 'New Arrival') {
      requestBody.product_sort = { "created_date": -1 }; // -1 for descending (newest first)
    } else if (option === 'Price: Low To High') {
      requestBody.product_sort = { "regularPrice": 1 }; // 1 for ascending
    } else if (option === 'Price: High To Low') {
      requestBody.product_sort = { "regularPrice": -1 }; // -1 for descending
    } else if (option === 'Top Rated') {
      // For rating, we'll sort on frontend since backend doesn't calculate avgRating
      requestBody.product_sort = { "created_date": -1 }; // Default sort, will be overridden
    } else if (option === 'Highest Discount') {
      // For discount, we'll sort on frontend since it's a lookup field
      requestBody.product_sort = { "created_date": -1 }; // Default sort, will be overridden
    } else {
      // Default sorting
      requestBody.product_sort = { "created_date": -1 };
    }

    // console.log('🔍 Sorting with requestBody:', requestBody);

    dispatch(fetchProductsWithFilters(requestBody)).then((action) => {
      // console.log("action data ---------------", action.payload);
      const state = action.payload;
      let productsData = [];
      if (state && state.allData) {
        productsData = state.allData;
      } else if (state && state?.data && state?.data?.allData) {
        productsData = state.data.allData;
      } else if (Array.isArray(state)) {
        productsData = state;
      }

      // Apply frontend sorting for rating and discount
      if (option === 'Top Rated') {
        productsData.sort((a, b) => {
          const ratingA = a.ratingData?.[0]?.avgRating || 0;
          const ratingB = b.ratingData?.[0]?.avgRating || 0;
          return ratingB - ratingA; // Descending order
        });
      } else if (option === 'Highest Discount') {
        productsData.sort((a, b) => {
          const discountA = a.discountData?.[0]?.discountValue || 0;
          const discountB = b.discountData?.[0]?.discountValue || 0;
          return discountB - discountA; // Descending order
        });
      }

      // console.log('🔍 Sorted products received:', productsData.length);
      setAllProducts(productsData);
      setCurrentPage(1);
      setHasMore(productsData.length === 10);
    });
  };

  const handleAgeApply = (ages) => {
    setSelectedAges(ages);
    setAgeDrawerVisible(false);

    // Trigger new API call with age filter
    const requestBody = {
      page: 1,
      perPage: 10,
      product_sub_categories: [subcategoryId],
      product_categories: [parentCategoryId],
      productSoldIndividually: productType === 'rental' ? "0" : "1",
    };

    // Add age filter
    if (ages.length > 0) {
      requestBody.tags = ages.map(age => {
        // Convert age format to match API requirements
        // Example: "10-12M" -> "10-12 Years"
        const match = age.match(/(\d+)\s*-\s*(\d+)\s*M/i);
        if (match) {
          return `${match[1]}-${match[2]} Years`;
        }
        // If already in correct format, return as is
        if (age.includes('Years')) {
          return age;
        }
        // Default conversion
        return age.replace('M', ' Years');
      });
    }

    // Add selected filters
    Object.keys(selectedFilters).forEach(filterTab => {
      if (selectedFilters[filterTab].length > 0) {
        if (filterTab === 'price' && selectedFilters[filterTab].length === 2) {
          requestBody.minPrice = selectedFilters[filterTab][0];
          requestBody.maxPrice = selectedFilters[filterTab][1];
        } else if (filterTab === 'category') {
          requestBody.product_categories = selectedFilters[filterTab];
        } else if (filterTab === 'subcategory') {
          requestBody.product_sub_categories = selectedFilters[filterTab];
        } else if (filterTab === 'size') {
          requestBody.productSize = selectedFilters[filterTab][0];
        } else if (filterTab === 'color') {
          if (requestBody.tags) {
            requestBody.tags = [...requestBody.tags, ...selectedFilters[filterTab]];
          } else {
            requestBody.tags = selectedFilters[filterTab];
          }
        } else if (filterTab === 'rating') {
          requestBody.ratingFilter = selectedFilters[filterTab];
        }
      }
    });

    // Add current sort if selected
    if (selectedSort) {
      if (selectedSort === 'New Arrival') {
        requestBody.product_sort = { "created_date": -1 };
      } else if (selectedSort === 'Price: Low To High') {
        requestBody.product_sort = { "regularPrice": 1 };
      } else if (selectedSort === 'Price: High To Low') {
        requestBody.product_sort = { "regularPrice": -1 };
      } else if (selectedSort === 'Top Rated') {
        requestBody.product_sort = { "rating": -1 };
      } else if (selectedSort === 'Highest Discount') {
        requestBody.product_sort = { "discountApplied": -1 };
      }
    }

    // console.log('🔍 Applying age filter with requestBody:', requestBody);

    dispatch(fetchProductsWithFilters(requestBody)).then((action) => {
      const state = action.payload;
      let productsData = [];
      if (state && state.allData) {
        productsData = state.allData;
      } else if (state && state?.data && state?.data?.allData) {
        productsData = state.data.allData;
      } else if (Array.isArray(state)) {
        productsData = state;
      }

      // Apply frontend sorting for rating and discount
      if (selectedSort === 'Top Rated') {
        productsData.sort((a, b) => {
          const ratingA = a.ratingData?.[0]?.avgRating || 0;
          const ratingB = b.ratingData?.[0]?.avgRating || 0;
          return ratingB - ratingA; // Descending order
        });
      } else if (selectedSort === 'Highest Discount') {
        productsData.sort((a, b) => {
          const discountA = a.discountData?.[0]?.discountValue || 0;
          const discountB = b.discountData?.[0]?.discountValue || 0;
          return discountB - discountA; // Descending order
        });
      }

      // console.log('🔍 Age filtered products received:', productsData.length);
      setAllProducts(productsData);
      setCurrentPage(1);
      setHasMore(productsData.length === 10);
    });
  };

  const handleAgeClear = () => {
    setSelectedAges([]);
  };

  const handleProductApply = (products) => {
    setSelectedProducts(products);
    setProductDrawerVisible(false);

    // Apply logic for rental/buying selection
    let newProductType = 'rental'; // default fallback
    if (products.length === 2) {
      newProductType = 'all';
    } else if (products.includes('rental')) {
      newProductType = 'rental';
    } else if (products.includes('buying')) {
      newProductType = 'buying';
    }

    setProductType(newProductType);

    // Trigger new API call with product type filter
    const requestBody = {
      page: 1,
      perPage: 10,
      product_sub_categories: [subcategoryId],
      product_categories: [parentCategoryId],
      productSoldIndividually: newProductType === 'rental' ? "0" : "1",
    };

    // Add age filter if selected
    if (selectedAges.length > 0) {
      requestBody.tags = selectedAges.map(age => {
        // Convert age format to match API requirements
        // Example: "10-12M" -> "10-12 Years"
        const match = age.match(/(\d+)\s*-\s*(\d+)\s*M/i);
        if (match) {
          return `${match[1]}-${match[2]} Years`;
        }
        // If already in correct format, return as is
        if (age.includes('Years')) {
          return age;
        }
        // Default conversion
        return age.replace('M', ' Years');
      });
    }

    // Add selected filters
    Object.keys(selectedFilters).forEach(filterTab => {
      if (selectedFilters[filterTab].length > 0) {
        if (filterTab === 'price' && selectedFilters[filterTab].length === 2) {
          requestBody.minPrice = selectedFilters[filterTab][0];
          requestBody.maxPrice = selectedFilters[filterTab][1];
        } else if (filterTab === 'category') {
          requestBody.product_categories = selectedFilters[filterTab];
        } else if (filterTab === 'subcategory') {
          requestBody.product_sub_categories = selectedFilters[filterTab];
        } else if (filterTab === 'size') {
          requestBody.productSize = selectedFilters[filterTab][0];
        } else if (filterTab === 'color') {
          if (requestBody.tags) {
            requestBody.tags = [...requestBody.tags, ...selectedFilters[filterTab]];
          } else {
            requestBody.tags = selectedFilters[filterTab];
          }
        } else if (filterTab === 'rating') {
          requestBody.ratingFilter = selectedFilters[filterTab];
        }
      }
    });

    // Add current sort if selected
    if (selectedSort) {
      if (selectedSort === 'New Arrival') {
        requestBody.product_sort = { "created_date": -1 };
      } else if (selectedSort === 'Price: Low To High') {
        requestBody.product_sort = { "regularPrice": 1 };
      } else if (selectedSort === 'Price: High To Low') {
        requestBody.product_sort = { "regularPrice": -1 };
      } else if (selectedSort === 'Top Rated') {
        // For rating, we'll sort on frontend since backend doesn't calculate avgRating
        requestBody.product_sort = { "created_date": -1 }; // Default sort, will be overridden
      } else if (selectedSort === 'Highest Discount') {
        // For discount, we'll sort on frontend since it's a lookup field
        requestBody.product_sort = { "created_date": -1 }; // Default sort, will be overridden
      }
    }

    // console.log('🔍 Applying product type filter with requestBody:', requestBody);

    dispatch(fetchProductsWithFilters(requestBody)).then((action) => {
      const state = action.payload;
      let productsData = [];
      if (state && state.allData) {
        productsData = state.allData;
      } else if (state && state?.data && state?.data?.allData) {
        productsData = state.data.allData;
      } else if (Array.isArray(state)) {
        productsData = state;
      }

      // Apply frontend sorting for rating and discount
      if (selectedSort === 'Top Rated') {
        productsData.sort((a, b) => {
          const ratingA = a.ratingData?.[0]?.avgRating || 0;
          const ratingB = b.ratingData?.[0]?.avgRating || 0;
          return ratingB - ratingA; // Descending order
        });
      } else if (selectedSort === 'Highest Discount') {
        productsData.sort((a, b) => {
          const discountA = a.discountData?.[0]?.discountValue || 0;
          const discountB = b.discountData?.[0]?.discountValue || 0;
          return discountB - discountA; // Descending order
        });
      }

      // console.log('🔍 Product type filtered products received:', productsData.length);
      setAllProducts(productsData);
      setCurrentPage(1);
      setHasMore(productsData.length === 10);
    });
  };

  const handleProductClear = () => {
    setSelectedProducts([]);
  };

  const handleFilterApply = async (tab, values) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [tab]: values
    }));
    setFilterDrawerVisible(false);

    // Build the request body with all current filters and sorting
    const requestBody = {
      page: 1,
      perPage: 10,
      ...(subcategoryId ? {
        product_sub_categories: [subcategoryId]
      } : {}),
      ...(parentCategoryId ? {
        product_categories: [parentCategoryId]
      } : {}),
      productSoldIndividually: productType === 'rental' ? "0" : "1",
    };

    // Add age filter if selected
    if (selectedAges.length > 0) {
      requestBody.tags = selectedAges.map(age => {
        const match = age.match(/(\d+)\s*-\s*(\d+)\s*M/i);
        if (match) {
          return `${match[1]}-${match[2]} Years`;
        }
        return age.replace('M', 'Y');
      });
    }

    // Add selected filters
    Object.keys(selectedFilters).forEach(filterTab => {
      if (selectedFilters[filterTab].length > 0) {
        if (filterTab === 'price' && selectedFilters[filterTab].length === 2) {
          requestBody.minPrice = selectedFilters[filterTab][0];
          requestBody.maxPrice = selectedFilters[filterTab][1];
        } else if (filterTab === 'category') {
          requestBody.product_categories = selectedFilters[filterTab];
        } else if (filterTab === 'subcategory') {
          requestBody.product_sub_categories = selectedFilters[filterTab];
        } else if (filterTab === 'size') {
          requestBody.productSize = selectedFilters[filterTab][0];
        } else if (filterTab === 'color') {
          if (requestBody.tags) {
            requestBody.tags = [...requestBody.tags, ...selectedFilters[filterTab]];
          } else {
            requestBody.tags = selectedFilters[filterTab];
          }
        } else if (filterTab === 'rating') {
          requestBody.ratingFilter = selectedFilters[filterTab];
        }
      }
    });

    // Add current sort if selected
    if (selectedSort) {
      if (selectedSort === 'New Arrival') {
        requestBody.product_sort = { "created_date": -1 };
      } else if (selectedSort === 'Price: Low To High') {
        requestBody.product_sort = { "regularPrice": 1 };
      } else if (selectedSort === 'Price: High To Low') {
        requestBody.product_sort = { "regularPrice": -1 };
      } else if (selectedSort === 'Top Rated') {
        requestBody.product_sort = { "created_date": -1 }; // Will be sorted on frontend
      } else if (selectedSort === 'Highest Discount') {
        requestBody.product_sort = { "created_date": -1 }; // Will be sorted on frontend
      }
    } else {
      requestBody.product_sort = { "created_date": -1 };
    }

    // Add the new filter values
    if (tab === 'price' && Array.isArray(values) && values.length === 2) {
      requestBody.minPrice = values[0];
      requestBody.maxPrice = values[1];
    } else if (tab === 'category' && values.length > 0) {
      requestBody.product_categories = values;
    } else if (tab === 'subcategory' && values.length > 0) {
      requestBody.product_sub_categories = values;
    } else if (tab === 'size' && values.length > 0) {
      requestBody.productSize = values[0]; // API expects single size
    } else if (tab === 'color' && values.length > 0) {
      // Add colors to existing tags or create new tags array
      if (requestBody.tags) {
        requestBody.tags = [...requestBody.tags, ...values];
      } else {
        requestBody.tags = values;
      }
    } else if (tab === 'rating' && values.length > 0) {
      // Rating filter will be handled on frontend
      requestBody.ratingFilter = values;
    }

    // console.log('🔍 Applying filter with requestBody:', requestBody);

    try {
      const action = await dispatch(fetchProductsWithFilters(requestBody));
      const state = action.payload;
      let productsData = [];
      if (state && state.allData) {
        productsData = state.allData;
      } else if (state && state?.data && state?.data?.allData) {
        productsData = state.data.allData;
      } else if (Array.isArray(state)) {
        productsData = state;
      }

      // Apply frontend sorting for rating and discount
      if (selectedSort === 'Top Rated') {
        productsData.sort((a, b) => {
          const ratingA = a.ratingData?.[0]?.avgRating || 0;
          const ratingB = b.ratingData?.[0]?.avgRating || 0;
          return ratingB - ratingA; // Descending order
        });
      } else if (selectedSort === 'Highest Discount') {
        productsData.sort((a, b) => {
          const discountA = a.discountData?.[0]?.discountValue || 0;
          const discountB = b.discountData?.[0]?.discountValue || 0;
          return discountB - discountA; // Descending order
        });
      }

      // Apply rating filter on frontend if needed
      if (tab === 'rating' && values.length > 0) {
        productsData = productsData.filter(product => {
          const productRating = product.ratingData?.[0]?.avgRating || 0;
          return values.some(ratingFilter => {
            if (ratingFilter === '4+') return productRating >= 4;
            if (ratingFilter === '3+') return productRating >= 3;
            if (ratingFilter === '2+') return productRating >= 2;
            if (ratingFilter === '1+') return productRating >= 1;
            return true;
          });
        });
      }

      // console.log('🔍 Filtered products received:', productsData.length);
      setAllProducts(productsData);
      setCurrentPage(1);
      setHasMore(productsData.length === 10);
    } catch (error) {
      //console.error('❌ Error applying filter:', error);
    }
  };

  const handleFilterClear = async (tab) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [tab]: []
    }));

    // Re-fetch products without the cleared filter
    const requestBody = {
      page: 1,
      perPage: 10,
      ...(subcategoryId ? {
        product_sub_categories: [subcategoryId]
      } : {}),
      ...(parentCategoryId ? {
        product_categories: [parentCategoryId]
      } : {}),
      productSoldIndividually: productType === 'rental' ? "0" : "1",
    };

    // Add age filter if selected
    if (selectedAges.length > 0) {
      requestBody.tags = selectedAges.map(age => {
        const match = age.match(/(\d+)\s*-\s*(\d+)\s*M/i);
        if (match) {
          return `${match[1]}-${match[2]} Years`;
        }
        return age.replace('M', 'Y');
      });
    }

    // Add selected filters
    Object.keys(selectedFilters).forEach(filterTab => {
      if (filterTab !== tab && selectedFilters[filterTab].length > 0) {
        if (filterTab === 'price' && selectedFilters[filterTab].length === 2) {
          requestBody.minPrice = selectedFilters[filterTab][0];
          requestBody.maxPrice = selectedFilters[filterTab][1];
        } else if (filterTab === 'category') {
          requestBody.product_categories = selectedFilters[filterTab];
        } else if (filterTab === 'subcategory') {
          requestBody.product_sub_categories = selectedFilters[filterTab];
        } else if (filterTab === 'size') {
          requestBody.productSize = selectedFilters[filterTab][0];
        } else if (filterTab === 'color') {
          if (requestBody.tags) {
            requestBody.tags = [...requestBody.tags, ...selectedFilters[filterTab]];
          } else {
            requestBody.tags = selectedFilters[filterTab];
          }
        } else if (filterTab === 'rating') {
          requestBody.ratingFilter = selectedFilters[filterTab];
        }
      }
    });

    // Add current sort if selected
    if (selectedSort) {
      if (selectedSort === 'New Arrival') {
        requestBody.product_sort = { "created_date": -1 };
      } else if (selectedSort === 'Price: Low To High') {
        requestBody.product_sort = { "regularPrice": 1 };
      } else if (selectedSort === 'Price: High To Low') {
        requestBody.product_sort = { "regularPrice": -1 };
      } else if (selectedSort === 'Top Rated') {
        requestBody.product_sort = { "created_date": -1 }; // Will be sorted on frontend
      } else if (selectedSort === 'Highest Discount') {
        requestBody.product_sort = { "created_date": -1 }; // Will be sorted on frontend
      }
    } else {
      requestBody.product_sort = { "created_date": -1 };
    }

    // console.log('🔍 Clearing filter with requestBody:', requestBody);

    try {
      const action = await dispatch(fetchProductsWithFilters(requestBody));
      const state = action.payload;
      let productsData = [];
      if (state && state.allData) {
        productsData = state.allData;
      } else if (state && state?.data && state?.data?.allData) {
        productsData = state.data.allData;
      } else if (Array.isArray(state)) {
        productsData = state;
      }

      // Apply frontend sorting for rating and discount
      if (selectedSort === 'Top Rated') {
        productsData.sort((a, b) => {
          const ratingA = a.ratingData?.[0]?.avgRating || 0;
          const ratingB = b.ratingData?.[0]?.avgRating || 0;
          return ratingB - ratingA; // Descending order
        });
      } else if (selectedSort === 'Highest Discount') {
        productsData.sort((a, b) => {
          const discountA = a.discountData?.[0]?.discountValue || 0;
          const discountB = b.discountData?.[0]?.discountValue || 0;
          return discountB - discountA; // Descending order
        });
      }

      // console.log('🔍 Products after clearing filter:', productsData.length);
      setAllProducts(productsData);
      setCurrentPage(1);
      setHasMore(productsData.length === 10);
    } catch (error) {
      //console.error('❌ Error clearing filter:', error);
    }
  };

  // Helper function to clear all filters
  const handleClearAllFilters = async () => {
    setSelectedFilters({});

    // Re-fetch products without any filters
    const requestBody = {
      page: 1,
      perPage: 10,
      ...(subcategoryId ? {
        product_sub_categories: [subcategoryId]
      } : {}),
      ...(parentCategoryId ? {
        product_categories: [parentCategoryId]
      } : {}),
      productSoldIndividually: productType === 'rental' ? "0" : "1",
    };

    // Add age filter if selected
    if (selectedAges.length > 0) {
      requestBody.tags = selectedAges.map(age => {
        const match = age.match(/(\d+)\s*-\s*(\d+)\s*M/i);
        if (match) {
          return `${match[1]}-${match[2]} Years`;
        }
        return age.replace('M', 'Y');
      });
    }

    // Add current sort if selected
    if (selectedSort) {
      if (selectedSort === 'New Arrival') {
        requestBody.product_sort = { "created_date": -1 };
      } else if (selectedSort === 'Price: Low To High') {
        requestBody.product_sort = { "regularPrice": 1 };
      } else if (selectedSort === 'Price: High To Low') {
        requestBody.product_sort = { "regularPrice": -1 };
      } else if (selectedSort === 'Top Rated') {
        requestBody.product_sort = { "created_date": -1 }; // Will be sorted on frontend
      } else if (selectedSort === 'Highest Discount') {
        requestBody.product_sort = { "created_date": -1 }; // Will be sorted on frontend
      }
    } else {
      requestBody.product_sort = { "created_date": -1 };
    }

    // console.log('🔍 Clearing all filters with requestBody:', requestBody);

    try {
      const action = await dispatch(fetchProductsWithFilters(requestBody));
      const state = action.payload;
      let productsData = [];
      if (state && state.allData) {
        productsData = state.allData;
      } else if (state && state?.data && state?.data?.allData) {
        productsData = state.data.allData;
      } else if (Array.isArray(state)) {
        productsData = state;
      }

      // Apply frontend sorting for rating and discount
      if (selectedSort === 'Top Rated') {
        productsData.sort((a, b) => {
          const ratingA = a.ratingData?.[0]?.avgRating || 0;
          const ratingB = b.ratingData?.[0]?.avgRating || 0;
          return ratingB - ratingA; // Descending order
        });
      } else if (selectedSort === 'Highest Discount') {
        productsData.sort((a, b) => {
          const discountA = a.discountData?.[0]?.discountValue || 0;
          const discountB = b.discountData?.[0]?.discountValue || 0;
          return discountB - discountA; // Descending order
        });
      }

      // console.log('🔍 Products after clearing all filters:', productsData.length);
      setAllProducts(productsData);
      setCurrentPage(1);
      setHasMore(productsData.length === 10);
    } catch (error) {
      //console.error('❌ Error clearing all filters:', error);
    }
  };

  const handleAddToCart = async (item) => {
    // Check if item is already in cart
    const productId = item._id || item.id || '';
    if (cartItems.has(productId)) {
      Toast.show({
        type: 'info',
        text1: 'Product already in cart'
      });
      return;
    }

    // Add to cart directly without rental picker
    const shopkeeperId = item.shopkeeperId || item.shopKeeperId || '';
    const merchantShopId = item.merchantShopId || item.shopId || '';
    const quantity = 1;
    const productNotes = '';
    const addons = [];

    try {
      const res = await cartApi.addToCart({
        shopkeeperId,
        merchantShopId,
        productId,
        quantity,
        productNotes,
        addons
      });
      // console.log('🔍 Cart API response:', res);

      if (res && res.success) {
        // console.log('🔍 Success - adding to cart');
        setCartCount((prev) => prev + 1);
        setCartItems(prev => new Set(prev).add(productId));

        // Show success toast
        Toast.show({
          type: 'success',
          text1: 'Product added to cart successfully!'
        });
      } else {
        // console.log('🔍 Failed to add to cart:', res?.error?.msg);

        // Show error toast
        Toast.show({
          type: 'error',
          text1: res?.error?.msg || 'Failed to add product to cart'
        });
      }
    } catch (e) {
      console.log('🔍 Error adding to cart:', e);

      // Show error toast
      Toast.show({
        type: 'error',
        text1: 'Error adding product to cart. Please try again.'
      });
    }
  };



  // Handler to toggle wishlist
  const handleToggleWishlist = async (item) => {
    const productId = item._id || item.id;
    if (!productId) return;
    const isWishlisted = wishlistItems.has(productId);
    if (isWishlisted) {
      // Remove from wishlist
      const res = await wishlistApi.removeFromWishlist(productId);
      if (res && res.success) {
        setWishlistItems(prev => {
          const newSet = new Set(prev);
          newSet.delete(productId);
          return newSet;
        });
      }
    } else {
      // Add to wishlist
      const res = await wishlistApi.addToWishlist(productId);
      if (res && res.success) {
        setWishlistItems(prev => new Set(prev).add(productId));
      }
    }
  };


  const maxPrice = route.params?.maxPrice;

  // Use allProducts for display, fallback to filteredProducts if allProducts is empty
  const displayProductsRaw = allProducts.length > 0 ? allProducts : (products.length > 0 ? products : filteredProducts);



  // Combine price and subcategory filtering
  const displayProducts = displayProductsRaw.filter(p => {
    // Subcategory filter
    let subcatMatch = true;
    if (subcategoryId) {
      subcatMatch =
        (p.product_sub_categories && p.product_sub_categories.includes(subcategoryId)) ||
        (p.product_sub_category && p.product_sub_category === subcategoryId);
    }
    // Price filter
    let priceMatch = true;
    if (maxPrice) {
      const price =
        parseFloat(p.regularPrice) ||
        parseFloat(p.costPerItem) ||
        parseFloat(p.price) ||
        0;
      priceMatch = price <= maxPrice;
    }
    return subcatMatch && priceMatch;
  });



  // Use displayProducts instead of productsToShow for the FlatList
  // If filtering results in empty array, fallback to original data
  const finalProductsToShow = searchTerm && searchTerm.length >= 3
    ? productsToShow
    : (displayProducts.length > 0 ? displayProducts : displayProductsRaw);


  // Log all rental products if rental is selected
  if (productType === 'rental') {
    const rentalProducts = products.filter(item => item.productSoldIndividually === "0");
    // console.log('Rental products:', rentalProducts);
  }

  // Add placeholder item if odd number of products to maintain 2-column layout
  const productsWithPlaceholder = finalProductsToShow.length % 2 !== 0
    ? [...finalProductsToShow, null]
    : finalProductsToShow;

  const renderItem = ({ item, index }) => {
    // If this is a placeholder item, render an empty view
    if (item === null) {
      return <View style={styles.placeholderCard} />;
    }

    // console.log(`🔍 Rendering item ${index}:`, item.title || item.description);

    const imageUrl = item.mainImage || (item.imageGallery && item.imageGallery[0]) || '';
    const fullImageUrl = imageUrl ? `${API_URL_CONFIG}/uploads/${imageUrl}` : 'https://via.placeholder.com/150';
    const isInCart = cartItems.has(item._id || item.id);



    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('RentScreen', {
          product: item
        })}
        activeOpacity={0.8}
      >
        <View style={styles.imageWrap}>
          <Image
            source={{
              uri: `${API_URL_CONFIG}/uploads/products/${item?.mainImage || item?.product_id?.mainImage}`
            }}
            style={styles.image}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={styles.heartBtn}
            onPress={() => handleToggleWishlist(item)}
          >
            <Icon
              name={wishlistItems.has(item._id || item.id) ? "heart" : "heart-outline"}
              size={responsiveSize(16)}
              color={wishlistItems.has(item._id || item.id) ? "red" : "#6C7278"}
            />
          </TouchableOpacity>
        </View>
        <Text
          fontFamily="semiBold"
          fontSize="sm"
          style={styles.title}
        >
          {`${item.title || item.productTitle || item.description || 'Product'}`}
        </Text>
        <Text
          fontFamily="medium"
          fontSize="xs"
          style={styles.location}
        >
          {`${item.description || ''}`}
        </Text>
        <View style={styles.ratingRow}>
          <View style={styles.ratingBox}>
            <Text
              fontFamily="bold"
              fontSize="xs"
              style={styles.ratingText}
            >
              {`★${item.rating || 0}`}
            </Text>
          </View>
          <Text
            fontFamily="medium"
            fontSize="xxs"
            style={styles.reviews}
          >
            {`(${item.reviews || 0})`}
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text
            fontFamily="medium"
            fontSize="md"
            style={styles.price}
          >
            {`₹${item.price || item.regularPrice || '0.00'}`}
          </Text>
          <Text
            fontFamily="medium"
            fontSize="xs"
            style={styles.oldPrice}
          >
            {`₹${item.oldPrice || item.costPerItem || ''}`}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.cartBtn,
            isInCart && {
              backgroundColor: '#0BBCB5',
              borderColor: '#0BBCB5'
            }
          ]}
          onPress={() => !isInCart && handleAddToCart(item)}
          disabled={isInCart}
        >
          <Text
            fontFamily="semiBold"
            fontSize="xs"
            style={[
              styles.cartBtnText,
              isInCart && {
                color: '#fff'
              }
            ]}
          >
            {isInCart ? 'Added to cart' : 'Add to cart'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  // Helper function to get active filter count
  const getActiveFilterCount = () => {
    let count = 0;
    Object.keys(selectedFilters).forEach(key => {
      if (selectedFilters[key] && selectedFilters[key].length > 0) {
        count += selectedFilters[key].length;
      }
    });
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  return (<SafeAreaView style={ styles.safeArea } 
    edges={
      ['right', 'bottom', 'left']
    } >
    <View style={
      styles.container
    } > 
      {
        /* Header */
      } 
      <HeaderSection title={category} onBack={ () => navigation.goBack() } showCart={true} onCartPress={() => navigation.navigate('Cart')} cartCount={ cartCount } />

      {
        /* Product Grid */
      } 
      {/* {console.log('🔍 Final products to show:', finalProductsToShow.length)}
      {console.log("error ",error)}
      {console.log("loading ",loading)} */}
      {
        loading && allProducts.length === 0 ? (<View style={{
            flex: 1, justifyContent: 'center', alignItems: 'center' }} >
            <Text> Loading products... </Text></View >
          ) : error ? (<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text> {error} </Text></View>
          ) : (finalProductsToShow.length === 0) ? (<View style={{
            flex: 1,justifyContent: 'center', alignItems: 'center'}}>
            <Text> No products found.</Text></View>
          ) : (<>
          {/* Clear All Filters Button */}
          {/* {activeFilterCount > 0 && (
              <View style={styles.clearFiltersContainer}>
                <TouchableOpacity 
                  style={styles.clearFiltersButton}
                  onPress={handleClearAllFilters}
                >
                  <Text style={styles.clearFiltersText}>
                    Clear All Filters ({activeFilterCount})
                  </Text>
                </TouchableOpacity>
              </View>
            )} */}

          {/* Selected Filters Display */}
          {console.log('🔍 Selected filters:', selectedFilters)}
          {Object.keys(selectedFilters).some(key => selectedFilters[key] && selectedFilters[key].length > 0) && (
            <View style={styles.selectedFiltersContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectedFiltersScroll}>
                {Object.keys(selectedFilters).map(filterKey => {
                  const filterValues = selectedFilters[filterKey];
                  if (!filterValues || filterValues.length === 0) return null;

                  return filterValues.map((value, index) => {
                    let displayName = value;

                    // Get display name for subcategories and categories
                    if (filterKey === 'subcategory') {
                      const subCat = subCategories?.find(sub => sub._id === value);
                      displayName = subCat?.name || subCat?.categoryTitle || subCat?.title || value;
                    } else if (filterKey === 'category') {
                      const cat = categories?.find(cat => cat._id === value);
                      displayName = cat?.name || cat?.categoryTitle || cat?.title || value;
                    }

                    return (
                      <></>
                    );
                  });
                })}
              </ScrollView>
            </View>
          )}
          <FlatList
            data={productsWithPlaceholder}
            renderItem={renderItem}
            keyExtractor={(item, index) => item ? item._id || item.id?.toString() : `placeholder-${index}`}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={true}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            removeClippedSubviews={false}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={10}
            getItemLayout={(data, index) => ({
              length: responsiveSize(350), // Approximate height of each item
              offset: responsiveSize(350) * Math.floor(index / 2),
              index,
            })}
            ListFooterComponent={
              isFetchingMore && hasMore ? (
                <View style={{
                  padding: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: 10,
                }}>
                  <LoaderDesign />
                </View>
              ) : null
            }
            ListFooterComponentStyle={{ alignSelf: 'center' }}
          />
        </>
        )
      }
      {/* Bottom Bar */}

      <View style={styles.bottomBar} >
        <TouchableOpacity style={[styles.bottomBarItem, styles.bottomBarBorder]}
          onPress={() => setSortDrawerVisible(true)}>
          <View style={styles.bottomBarItemContent} >
            <Text fontFamily="regular" fontSize="md"
              style={[ styles.bottomBarText,
                  sortDrawerVisible && {
                    color: '#0BBCB5'
                  }]
              } 
            >Sort 
            </Text> 
            {
              sortDrawerVisible ? <SortIcon2 height={
                responsiveSize(21)
              }
              width={
                responsiveSize(21)
              }
              /> : <SortIcon height={responsiveSize(21)} width={responsiveSize(21)} />
            } 
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={
          [styles.bottomBarItem, styles.bottomBarBorder]
        }
          onPress={
            () => setAgeDrawerVisible(true)
          }>
          <Text fontFamily="regular"
            fontSize="md"
            style={
              [styles.bottomBarText, ageDrawerVisible && {
                color: '#0BBCB5'
              }]
            }> Age </Text> 
        </TouchableOpacity >

        <TouchableOpacity style={
          [styles.bottomBarItem, styles.bottomBarBorder]
        }
          onPress={
            () => setProductDrawerVisible(true)
          } >
          <Text fontFamily="regular"
            fontSize="md"
            style={
              [styles.bottomBarText, productDrawerVisible && {
                color: '#0BBCB5'
              }]
            }>Product</Text> 
        </TouchableOpacity>

        <TouchableOpacity style={
          styles.bottomBarItem
        }
          onPress={
            () => setFilterDrawerVisible(true)
          }>
          <View style={
            styles.bottomBarItemContent
          }>
            <Text fontFamily="regular"
              fontSize="md"
              style={
                [styles.bottomBarText, filterDrawerVisible && {
                  color: '#0BBCB5'
                }]
              }>Filter</Text>
              {
              filterDrawerVisible ? <Feather name="filter"
                size={
                  responsiveSize(20)
                }
                color="#0BBCB5" /> : <Feather name="filter"
                  size={
                    responsiveSize(20)
                  }
                  color="black" />
            } 
            {
              /* Show filter count if there are active filters */
              activeFilterCount > 0 && (
                <View style={styles.filterBadge}>
                  <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
                </View>
              )
          }
          </View> 
        </TouchableOpacity > 
      </View>

      {
        /* All Drawers */
      } 
      <SortDrawer visible={
        sortDrawerVisible
      }
        onClose={
          () => setSortDrawerVisible(false)
        }
        selected={
          selectedSort
        }
        onSelect={
          handleSortSelect
        }
      /> 
      <AgeDrawer visible={
        ageDrawerVisible
      }
        onClose={
          () => setAgeDrawerVisible(false)
        }
        selectedAges={
          selectedAges
        }
        onApply={
          handleAgeApply
        }
        onClear={
          handleAgeClear
        }
      /> 
      <ProductDrawer visible={
        productDrawerVisible
      }
        onClose={
          () => setProductDrawerVisible(false)
        }
        selectedProducts={
          productType === 'all' ? ['rental', 'buying'] : productType === 'rental' ? ['rental'] : productType === 'buying' ? ['buying'] : []
        }
        onApply={
          handleProductApply
        }
        onClear={
          handleProductClear
        }
      /> 
      <FilterDrawer 
        visible={
          filterDrawerVisible
        }
        onClose={
          () => setFilterDrawerVisible(false)
        }
        selectedFilters={
          selectedFilters
        }
        onApply={
          handleFilterApply
        }
        onClear={
          handleFilterClear
        }
        onSelect={
          (tab, values) => {
            setSelectedFilters(prev => ({
              ...prev,
              [tab]: values
            }));
          }
        }
        parentCategoryId={
          parentCategoryId
        }
      />
    </View> 
    </SafeAreaView>
  );
};

const cardWidth = (width - responsiveSize(40)) / 2;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F3F3',
  },
  container: {
    flex: 1,
    position: 'relative',
  },
  header: {
    height: responsiveSize(45),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: responsiveSize(16),
    borderBottomWidth: 2,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    marginTop: 35
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(5)
  },
  backArrow: {
    fontSize: 22,
    color: '#222',
  },
  headerTitle: {
    color: '#222',
  },
  itemCount: {
    color: '#888',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    paddingHorizontal: responsiveSize(10),
    width: cardWidth,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    marginBottom: responsiveSize(3),
    paddingVertical: responsiveSize(8),
    flex: 1
  },
  imageWrap: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: responsiveSize(4),
    // borderWidth: 2,
    // borderColor: 'red',
  },
  image: {
    width: '100%',
    height: responsiveSize(150),
    borderRadius: responsiveSize(8),
    resizeMode: 'cover',
    boxShadow: '0px 3px 4px 0px #AFAFAF40',
    // borderWidth:1
  },
  heartBtn: {
    position: 'absolute',
    top: responsiveSize(-5),
    right: responsiveSize(-5),
    backgroundColor: '#fff',
    borderRadius: responsiveSize(16),
    elevation: 2,
    height: responsiveSize(24),
    width: responsiveSize(24),
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    color: '#222',
    lineHeight: responsiveSize(18)
  },
  location: {
    color: '#888',
    lineHeight: responsiveSize(15)
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(2),
    gap: responsiveSize(4),
    marginTop: 5
  },
  ratingBox: {
    backgroundColor: '#056C47',
    borderRadius: responsiveSize(4),
    paddingHorizontal: responsiveSize(6),
    paddingVertical: responsiveSize(3),

  },
  ratingText: {
    color: '#fff',
    lineHeight: responsiveSize(15)
  },
  reviews: {
    color: '#888',
    lineHeight: responsiveSize(15),
    marginTop: 5
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(3),
    gap: responsiveSize(8),
    marginTop: responsiveSize(1)
  },
  price: {
    color: '#222',
    lineHeight: responsiveSize(20)
  },
  oldPrice: {
    color: '#888',
    textDecorationLine: 'line-through',
    lineHeight: responsiveSize(15)
  },
  cartBtn: {
    borderWidth: 1,
    borderColor: '#0BBCB5',
    borderRadius: responsiveSize(6),
    marginTop: responsiveSize(1),
    height: responsiveSize(29.5),
    justifyContent: 'center',
    alignItems: 'center'
  },
  cartBtnText: {
    color: '#0BBCB5',
    textAlign: 'center',
    lineHeight: responsiveSize(15)
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: responsiveSize(3),
    paddingHorizontal: responsiveSize(11),
    gap: responsiveSize(5),
    alignItems: 'flex-start'
  },
  listContent: {
    paddingBottom: responsiveSize(60),
    paddingTop: responsiveSize(5)
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: responsiveSize(59),
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 10,

  },
  bottomBarItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveSize(45)
  },
  bottomBarBorder: {
    borderRightWidth: 1,
    borderRightColor: '#eee',
  },
  bottomBarText: {
    color: '#222',
    // fontSize: responsiveSize(13),
    marginTop: responsiveSize(2),
  },
  filterText: {
    color: '#0BBCB5',
  },
  bottomBarItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(5)
  },
  sortIcon: {
    width: responsiveSize(20),
    height: responsiveSize(20),
  },
  filterIcon: {
    width: responsiveSize(20),
    height: responsiveSize(20),
  },
  placeholderCard: {
    width: cardWidth,
    height: responsiveSize(350), // Approximate height of a product card
    marginBottom: responsiveSize(3),
    backgroundColor: 'transparent', // Transparent so it's invisible
  },
  filterBadge: {
    position: 'absolute',
    top: responsiveSize(-5),
    right: responsiveSize(-5),
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(10),
    width: responsiveSize(20),
    height: responsiveSize(20),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  filterBadgeText: {
    color: '#fff',
    fontSize: responsiveSize(12),
    fontWeight: 'bold',
  },
  clearFiltersContainer: {
    paddingHorizontal: responsiveSize(16),
    paddingVertical: responsiveSize(10),
    backgroundColor: '#F3F3F3',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  clearFiltersButton: {
    backgroundColor: '#0BBCB5',
    paddingVertical: responsiveSize(8),
    paddingHorizontal: responsiveSize(15),
    borderRadius: responsiveSize(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearFiltersText: {
    color: '#fff',
    fontSize: responsiveSize(14),
    fontWeight: 'bold',
  },
  selectedFiltersContainer: {
    paddingHorizontal: responsiveSize(16),
    paddingVertical: responsiveSize(8),
    backgroundColor: '#F3F3F3',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedFiltersScroll: {
    flexGrow: 0,
  },
  selectedFilterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(16),
    paddingHorizontal: responsiveSize(12),
    paddingVertical: responsiveSize(6),
    marginRight: responsiveSize(8),
    marginBottom: responsiveSize(4),
  },
  selectedFilterText: {
    color: '#fff',
    fontSize: responsiveSize(12),
    fontWeight: '500',
    marginRight: responsiveSize(4),
  },
  removeFilterButton: {
    width: responsiveSize(16),
    height: responsiveSize(16),
    borderRadius: responsiveSize(8),
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeFilterText: {
    color: '#fff',
    fontSize: responsiveSize(12),
    fontWeight: 'bold',
    lineHeight: responsiveSize(16),
  },
});

export default ProductScreen;