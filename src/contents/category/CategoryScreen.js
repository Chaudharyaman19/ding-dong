import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image, Dimensions, ActivityIndicator, ScrollView } from 'react-native';
import { Text as TextTheme } from '../../components/Theme';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchActiveCategories,
  fetchActiveSubCategories,
  fetchSubcategoriesById,
  setSelectedCategory,
  setSelectedSubCategory
} from '../../redux/slices/category';
import { API_URL_CONFIG } from '../../config/env';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');
const isSmallScreen = width < 360;
const isMediumScreen = width >= 360 && width < 400;

// Helper function to handle image sources (local assets vs remote URLs)
const getImageSource = (imagePath) => {
  if (!imagePath) {
    return require('../../assets/images/category1.png');
  }

  // If it's already a require() result (local asset), return as is
  if (typeof imagePath === 'number') {
    return imagePath;
  }

  // If it's a string (remote URL), return the URL
  if (typeof imagePath === 'string') {
    // Check if it's a full URL or just a filename
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return { uri: imagePath };
    } else {
      // If it's just a filename, construct the full URL with correct path for category images
      const fullUrl = `https://d4dramadresses.com:8000/uploads/category-logo/${imagePath}`;
      return { uri: fullUrl };
    }
  }

  // Fallback to default image
  return require('../../assets/images/category1.png');
};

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
  const transformed = categoriesArray.map(category => {
    const transformedItem = {
      id: category._id || category.id,
      name: category.categoryTitle || category.name || category.title,
      title: category.categoryTitle || category.name || category.title, // Add title field for subcategories
      image: category.logo || category.image,
      parentCat: category.parentCat || category.parentCategory || category.parent_id,
      // Keep original data for reference
      originalData: category
    };

    // console.log('🔄 CategoryScreen: Transformed category:', transformedItem);
    return transformedItem;
  });

  // console.log('🔄 CategoryScreen: Total transformed categories:', transformed.length);
  return transformed;
};

// Helper function to separate categories from subcategories
const separateCategoriesAndSubcategories = (combinedData) => {
  if (!combinedData || !Array.isArray(combinedData)) {
    return { categories: [], subCategories: [] };
  }

  const categories = [];
  const subCategories = [];

  combinedData.forEach(item => {
    // If parentCat is null or undefined, it's a main category
    if (!item.parentCat && item.parentCat !== null) {
      categories.push(item);
    } else {
      subCategories.push(item);
    }
  });

  return { categories, subCategories };
};

const CategoryContent = () => {
  const dispatch = useDispatch();
  const {
    categories,
    subCategories,
    loading,
    subCategoriesLoading,
    subcategoriesByCategory,
    subcategoriesByIdLoading
  } = useSelector((state) => state.category);
  
  // Debug Redux state
  // console.log('🔍 CategoryScreen: Redux state - categories:', categories);
  // console.log('🔍 CategoryScreen: Redux state - loading:', loading);
  // console.log('🔍 CategoryScreen: Redux state - subCategories:', subCategories);
  // console.log('🔍 CategoryScreen: Redux state - subCategoriesLoading:', subCategoriesLoading);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const navigation = useNavigation();

  useFocusEffect(
    React.useCallback(() => {
      // Only reload if categories are missing or empty and not currently loading
      if ((!categories || categories.length === 0) && !loading) {
        loadCategoriesData();
      }
    }, [categories, loading])
  );

  useEffect(() => {
    // Load categories
    loadCategoriesData();
    // Also load subcategories immediately
    loadSubcategoriesData();
  }, []);

  // Update selected category when categories change
  useEffect(() => {
    if (displayCategories.length > 0 && !selectedCategoryId) {
      // If no category is selected, select the first one
      const firstCategoryId = displayCategories[0].id;
      setSelectedCategoryId(firstCategoryId);
      dispatch(setSelectedCategory(firstCategoryId));
    }
  }, [displayCategories, selectedCategoryId]);

  // Load all subcategories when categories are loaded
  useEffect(() => {
    if (categories && categories.length > 0 && !subCategoriesLoading && (!subCategories || subCategories.length === 0)) {
      dispatch(fetchActiveSubCategories('all'));
    }
  }, [categories, subCategoriesLoading, subCategories, dispatch]);

  // Load subcategories when selected category changes
  useEffect(() => {
    if (validSelectedCategoryId && !subcategoriesByCategory[validSelectedCategoryId]) {
      dispatch(fetchSubcategoriesById(validSelectedCategoryId));
    }
  }, [validSelectedCategoryId, subcategoriesByCategory]);

  const loadCategoriesData = () => {
    // console.log('🔄 CategoryScreen: Loading categories data...');
    // console.log('🔗 CategoryScreen: Using API URL:', API_URL_CONFIG);
    
    // Call the Redux action
    // console.log('🚀 CategoryScreen: Dispatching fetchActiveCategories...');
    dispatch(fetchActiveCategories());
  };

  const loadSubcategoriesData = () => {
    dispatch(fetchActiveSubCategories('all'));
  };

  // Transform API data to app format
  const transformedData = transformCategoryData(categories);
  // console.log('🔄 CategoryScreen: Transformed data:', transformedData);

  // Use the categories data (items with parentCat: null or undefined)
  const displayCategories = transformedData.filter(category => !category.parentCat);
  // console.log('🔄 CategoryScreen: Display categories:', displayCategories);
  // console.log('🔄 CategoryScreen: Display categories length:', displayCategories.length);

  // Ensure we always have a valid selected category
  const validSelectedCategoryId = selectedCategoryId && displayCategories.find(cat => cat.id === selectedCategoryId)
    ? selectedCategoryId
    : (displayCategories.length > 0 ? displayCategories[0].id : null);

  // Get subcategories for the selected category
  const getSubcategoriesForSelectedCategory = () => {
    if (!validSelectedCategoryId) {
      return [];
    }

    if (!subCategories || subCategoriesLoading) {
      return [];
    }

    // Filter subcategories by the selected category
    const filteredSubcategories = subCategories.filter(subcategory => {
      const matches = subcategory.parentCat === validSelectedCategoryId;
      return matches;
    });

    // Transform to app format
    const transformedSubcategories = filteredSubcategories.map(sub => ({
      id: sub._id,
      name: sub.categoryTitle,
      title: sub.categoryTitle,
      description: sub.description,
      image: sub.logo,
      parentCat: sub.parentCat,
      parentCategoryName: sub.parent_category_name,
      originalData: sub
    }));

    return transformedSubcategories;
  };

  const displaySubCategories = getSubcategoriesForSelectedCategory();

  const handleCategorySelect = (categoryId) => {
    setSelectedCategoryId(categoryId);
    dispatch(setSelectedCategory(categoryId));
  };

  // Handler for subcategory click
  const handleSubcategoryPress = (subcategory) => {
    navigation.navigate('product', {
      subcategoryId: subcategory.id,
      subcategoryName: subcategory.name || subcategory.title,
    });
  };

  const renderCategoryItem = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => handleCategorySelect(item.id)}
        style={[styles.tabItem]}
      >
        <View style={{ width: '100%', flexDirection: 'row', gap: 8, }}>
          <View style={[item.id === validSelectedCategoryId && styles.activeBorder]}></View>
          {item.id === validSelectedCategoryId ? (
            <LinearGradient
              colors={['#B6FFFC', '#72E3DF']}
              style={[styles.activeTabItem]}
            >
              <Image
                source={getImageSource(item.image)}
                style={styles.tabImage}
                onError={() => console.log('Failed to load image for category:', item.name, 'Image path:', item.image)}
                defaultSource={require('../../assets/images/category1.png')}
              />
            </LinearGradient>
          ) : (
            <View style={[styles.inactiveItem]}>
              <Image
                source={getImageSource(item.image)}
                style={styles.tabImage}
                onError={() => console.log('Failed to load image for category:', item.name, 'Image path:', item.image)}
                defaultSource={require('../../assets/images/category1.png')}
              />
            </View>
          )}
        </View>
        <TextTheme
          fontFamily={item.id === validSelectedCategoryId ? "semiBold" : "medium"}
          fontSize={isSmallScreen ? "xxs" : "xs"}
          style={item.id === validSelectedCategoryId ? styles.activeTabText : styles.tabText}
        >
          {item.name || ''}
        </TextTheme>
      </TouchableOpacity>
    );
  };

  const renderRightContent = () => {
    const selectedCategory = displayCategories.find(cat => cat.id === validSelectedCategoryId);
    const isLoading = loading || subCategoriesLoading || subcategoriesByIdLoading;

    return (
      <View style={styles.rightPanel}>
        <TextTheme
          fontFamily="semiBold"
          fontSize={isSmallScreen ? "xs" : "sm"}
          style={styles.rightTitle}
        >
          {selectedCategory?.name || 'Category'}
        </TextTheme>

        {isLoading ? (
          <View style={styles.subCategoriesLoadingContainer}>
            <ActivityIndicator size="small" color="#72E3DF" />
            <TextTheme style={styles.subCategoriesLoadingText}>
              {subCategoriesLoading ? 'Loading sub-categories...' :
                subcategoriesByIdLoading ? 'Loading category sub-categories...' :
                  'Loading categories...'}
            </TextTheme>
          </View>
        ) : (
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={styles.scrollViewContent}
          >
            <View style={styles.gridContainer}>
              {displaySubCategories.length > 0 ? (
                displaySubCategories.map(item => {
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.gridItem}
                      onPress={() => handleSubcategoryPress(item)}
                      activeOpacity={0.7}
                    >
                      <View style={styles.gridImageContainer}>
                        <Image
                          source={getImageSource(item.image)}
                          style={styles.gridImage}
                          onError={(error) => {
                            //console.log('Failed to load image for subcategory:', item.name || item.title);
                            //console.log('Image path:', item.image);
                            //console.log('Error details:', error);
                          }}
                          defaultSource={require('../../assets/images/category1.png')}
                        />
                      </View>
                      <TextTheme
                        fontFamily="semiBold"
                        fontSize={isSmallScreen ? "xxs" : "xs"}
                        style={styles.gridText}
                      >
                        {`${item.name || item.title || 'Sub-category'}`}
                      </TextTheme>
                      {item.description && (
                        <TextTheme
                          fontFamily="regular"
                          fontSize={isSmallScreen ? "xxxs" : "xxs"}
                          style={styles.gridDescription}
                          numberOfLines={2}
                        >
                          {`${item.description}`}
                        </TextTheme>
                      )}
                      {item.parentCategoryName && (
                        <TextTheme
                          fontFamily="medium"
                          fontSize={isSmallScreen ? "xxxs" : "xxs"}
                          style={styles.parentCategoryName}
                        >
                          {`${item.parentCategoryName}`}
                        </TextTheme>
                      )}
                    </TouchableOpacity>
                  );
                })
              ) : (
                <View style={styles.noSubcategoriesContainer}>
                  <TextTheme style={styles.noSubcategoriesText}>
                    No sub-categories found for this category
                  </TextTheme>
                </View>
              )}
            </View>
          </ScrollView>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#72E3DF" />
        <TextTheme style={styles.loadingText}>Loading categories...</TextTheme>
      </View>
    );
  }

  if (displayCategories.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#72E3DF" />
        <TextTheme style={styles.loadingText}>Loading categories...</TextTheme>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        <View style={styles.leftSidebarContainer}>
          <FlatList
            data={displayCategories}
            renderItem={renderCategoryItem}
            keyExtractor={item => item.id}
            style={styles.leftSidebar}
            showsVerticalScrollIndicator={false}
          />
        </View>
        {renderRightContent()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainContent: {
    flexDirection: 'row',
    flex: 1,
    marginTop: 5
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  subCategoriesLoadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  subCategoriesLoadingText: {
    marginTop: 10,
    color: '#666',
    fontSize: 12,
  },
  noSubcategoriesContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  noSubcategoriesText: {
    color: '#666',
    textAlign: 'center',
    fontSize: 14,
  },
  leftSidebarContainer: {
    width: isSmallScreen ? '30%' : '25%',
  },
  leftSidebar: {
    backgroundColor: '#fff',
    borderRightColor: '#eee',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
    zIndex: 10,
    paddingTop: 5
  },
  tabItem: {
    paddingVertical: isSmallScreen ? 2 : 4,
    alignItems: 'center',
  },
  activeTabItem: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    width: isSmallScreen ? 50 : 65,
    height: isSmallScreen ? 35 : 45,
    boxShadow: '0px 4px 4px 0px #00000040'
  },
  inactiveItem: {
    width: '75%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10
  },
  activeBorder: {
    width: 7,
    backgroundColor: '#7ce7e3',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  tabImage: {
    width: isSmallScreen ? 40 : 50,
    height: isSmallScreen ? 40 : 50,
    borderRadius: 8,
    resizeMode: 'contain',
    marginBottom: 4
  },
  tabText: {
    marginTop: 4,
    color: '#444',
    textAlign: 'center',
    fontSize: isSmallScreen ? 8 : 10
  },
  activeTabText: {
    color: '#000',
    marginTop: 7,
    textAlign: 'center'
  },
  rightPanel: {
    flex: 1,
    padding: isSmallScreen ? 5 : 10,
    backgroundColor: '#fff',
  },
  rightTitle: {
    marginBottom: isSmallScreen ? 8 : 12,
    textTransform: 'capitalize',
    marginLeft: isSmallScreen ? 10 : 15
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingBottom: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingHorizontal: isSmallScreen ? 5 : 10,
  },
  gridItem: {
    width: isSmallScreen ? '45%' : '30%',
    alignItems: 'center',
    marginBottom: isSmallScreen ? 16 : 20,
    marginHorizontal: isSmallScreen ? '2.5%' : '1.66%',
    paddingHorizontal: 4,
  },
  gridImageContainer: {
    height: isSmallScreen ? 50 : 60,
    width: isSmallScreen ? 50 : 60,
    backgroundColor: '#E4E4E4',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: isSmallScreen ? 6 : 8,
  },
  gridImage: {
    width: '100%',
    height: isSmallScreen ? 50 : 60,
    borderRadius: 8,
    resizeMode: 'contain',
  },
  gridText: {
    textAlign: 'center',
  },
  gridDescription: {
    textAlign: 'center',
    marginTop: 4,
    color: '#666',
    lineHeight: 14,
  },
  parentCategoryName: {
    textAlign: 'center',
    marginTop: 2,
    color: '#72E3DF',
    fontStyle: 'italic',
  },
});

export default CategoryContent;
