import React, { useState, useRef, useEffect, useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, Pressable, ScrollView, Dimensions, TextInput, PanResponder } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Text as TextTheme } from '../Theme';
import CheckboxIcon from '../../assets/icons/checkbox.svg';
import { fetchActiveCategories, fetchActiveSubCategories } from '../../redux/slices/category';

const { width, height } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const filterTabs = [
  { label: 'Category', key: 'category' },
  { label: 'Subcategory', key: 'subcategory' },
  { label: 'Price', key: 'price' },
  { label: 'Rating', key: 'rating' },
  { label: 'Size', key: 'size' },
  { label: 'Color', key: 'color' },
];

const ratingOptions = [
  '4+ Stars',
  '3+ Stars', 
  '2+ Stars',
  '1+ Star'
];

const subcategoryOptions = [
  'Kids Clothes', 'Kids Clothes', 'Kids Clothes Best', 'Kids Clothes',
  'Kids Clothes', 'Kids Clothes', 'Kids Clothes', 'Kids Clothes',
  'Kids Clothes', 'Kids Clothes', 'Kids Clothes', 'Kids Clothes',
];

const sizeOptions = [
  '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30',
  '31', '32', '33', '34', '35', '36', '37', '38', '39', '40'
];

const colorOptions = [
  { id: 'Red', name: 'Red', value: '#FF0000', displayName: 'Red' },
  { id: 'Blue', name: 'Blue', value: '#0000FF', displayName: 'Blue' },
  { id: 'Green', name: 'Green', value: '#00FF00', displayName: 'Green' },
  { id: 'Yellow', name: 'Yellow', value: '#FFFF00', displayName: 'Yellow' },
  { id: 'Purple', name: 'Purple', value: '#800080', displayName: 'Purple' },
  { id: 'Orange', name: 'Orange', value: '#FFA500', displayName: 'Orange' },
  { id: 'Pink', name: 'Pink', value: '#FFC0CB', displayName: 'Pink' },
  { id: 'Brown', name: 'Brown', value: '#A52A2A', displayName: 'Brown' },
  { id: 'Black', name: 'Black', value: '#000000', displayName: 'Black' },
  { id: 'White', name: 'White', value: '#FFFFFF', displayName: 'White' },
  { id: 'Gray', name: 'Gray', value: '#808080', displayName: 'Gray' },
  { id: 'Navy', name: 'Navy', value: '#000080', displayName: 'Navy' },
  { id: 'Teal', name: 'Teal', value: '#008080', displayName: 'Teal' },
  { id: 'Maroon', name: 'Maroon', value: '#800000', displayName: 'Maroon' },
  { id: 'Lime', name: 'Lime', value: '#00FF00', displayName: 'Lime' },
  { id: 'Cyan', name: 'Cyan', value: '#00FFFF', displayName: 'Cyan' },
  { id: 'Magenta', name: 'Magenta', value: '#FF00FF', displayName: 'Magenta' },
  { id: 'Gold', name: 'Gold', value: '#FFD700', displayName: 'Gold' },
  { id: 'Silver', name: 'Silver', value: '#C0C0C0', displayName: 'Silver' },
  { id: 'Beige', name: 'Beige', value: '#F5F5DC', displayName: 'Beige' },
  { id: 'Coral', name: 'Coral', value: '#FF7F50', displayName: 'Coral' },
  { id: 'Indigo', name: 'Indigo', value: '#4B0082', displayName: 'Indigo' },
  { id: 'Violet', name: 'Violet', value: '#EE82EE', displayName: 'Violet' },
  { id: 'Turquoise', name: 'Turquoise', value: '#40E0D0', displayName: 'Turquoise' },
  { id: 'Khaki', name: 'Khaki', value: '#F0E68C', displayName: 'Khaki' }
];

const FilterDrawer = ({ visible, onClose, selectedFilters = {}, onSelect, onClear, onApply, parentCategoryId = null }) => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('subcategory');
  const [selected, setSelected] = useState(selectedFilters[activeTab] || []);
  const [priceRange, setPriceRange] = useState([100, 5000]);
  const [minPrice, setMinPrice] = useState('100');
  const [maxPrice, setMaxPrice] = useState('5000');
  const [sliderWidth, setSliderWidth] = useState(0);
  const [sliderLeft, setSliderLeft] = useState(0);
  const [draggingThumb, setDraggingThumb] = useState(null); // 'min' or 'max'
  const sliderRef = useRef(null);

  // Redux selectors
  const { categories, subCategories, loading, subCategoriesLoading, error, subCategoriesError } = useSelector((state) => state.category);
  const { products, loading: productsLoading, error: productsError } = useSelector((state) => state.product);

  // Update selected when tab changes
  React.useEffect(() => {
    const currentSelected = selectedFilters[activeTab] || [];
    setSelected(currentSelected);
  }, [activeTab, selectedFilters]);

  // Fetch data when category or subcategory tab is clicked
  useEffect(() => {
    
    if (activeTab === 'category' && categories.length === 0) {
      dispatch(fetchActiveCategories());
    } else if (activeTab === 'subcategory' && subCategories.length === 0) {
      dispatch(fetchActiveSubCategories());
    }
  }, [activeTab, categories.length, subCategories.length, dispatch]);

  const handleToggle = (option) => {
    const newSelected = selected.includes(option.id) 
      ? selected.filter(o => o !== option.id) 
      : [...selected, option.id];
    setSelected(newSelected);
    // Immediately update the selectedFilters prop to trigger re-renders
    if (onSelect) {
      onSelect(activeTab, newSelected);
    }
    // If category is selected, update subcategory options
    if (activeTab === 'category') {
      // console.log(`🔍 [FilterDrawer] Category selected, will update subcategory options`);
    }
  };

  const handleTabChange = (key) => {
    setActiveTab(key);
    // Initialize selected state with IDs for category and subcategory
    const currentSelected = selectedFilters[key] || [];
    setSelected(currentSelected);
    // Fetch data when switching to category or subcategory tabs
    if (key === 'category' && categories.length === 0) {
      dispatch(fetchActiveCategories());
    } else if (key === 'subcategory' && subCategories.length === 0) {
      dispatch(fetchActiveSubCategories());
    }
  };

  const handleClear = async () => {
    try {
      // Clear the current tab selection
      if (onClear) onClear(activeTab);
      setSelected([]);
      
      if (activeTab === 'price') {
        setPriceRange([100, 5000]);
        setMinPrice('100');
        setMaxPrice('5000');
      }

      // Let ProductScreen handle the API call
      if (onApply) onApply(activeTab, []);
    } catch (error) {
      //console.error('❌ [FilterDrawer] Error clearing filters:', error);
    }
  };

  const handleApply = async () => {
    try {
      // Call the original onApply callback to let ProductScreen handle the API call
      let dataToPass;
      if (activeTab === 'price') {
        dataToPass = priceRange;
      } else if (activeTab === 'subcategory' || activeTab === 'category') {
        // For subcategory and category, pass the selected IDs
        dataToPass = selected;
      } else if (activeTab === 'color') {
        // For colors, pass the selected color names (which are the IDs)
        dataToPass = selected;
      } else {
        // For other tabs (size, rating), pass the selected values
        dataToPass = selected;
      }
      
      if (onApply) onApply(activeTab, dataToPass);
      if (onSelect) onSelect(activeTab, dataToPass);
      
      onClose && onClose();
    } catch (error) {
      //console.error('❌ [FilterDrawer] Error applying filters:', error);
    }
  };

  const handleMinPriceChange = (value) => {
    const numValue = parseInt(value) || 100;
    const clampedValue = Math.max(100, Math.min(numValue, priceRange[1]));
    setMinPrice(value);
    setPriceRange([clampedValue, priceRange[1]]);
  };

  const handleMaxPriceChange = (value) => {
    const numValue = parseInt(value) || 5000;
    const clampedValue = Math.max(priceRange[0], Math.min(numValue, 5000));
    setMaxPrice(value);
    setPriceRange([priceRange[0], clampedValue]);
  };

  const handleSliderPress = (evt) => {
    if (!sliderWidth) return;
    
    const touchX = evt.nativeEvent.locationX;
    const clampedTouchX = Math.max(0, Math.min(touchX, sliderWidth));
    const newPrice = getPriceFromPosition(clampedTouchX);
    
    
    // Determine which thumb to move based on which side of the current range the touch is
    if (newPrice < priceRange[0]) {
      // Touch is on the left side, move min thumb
      const clampedPrice = Math.max(100, Math.min(newPrice, priceRange[1] - 100));
      setPriceRange([clampedPrice, priceRange[1]]);
      setMinPrice(clampedPrice.toString());
    } else if (newPrice > priceRange[1]) {
      // Touch is on the right side, move max thumb
      const clampedPrice = Math.max(priceRange[0] + 100, Math.min(newPrice, 5000));
      setPriceRange([priceRange[0], clampedPrice]);
      setMaxPrice(clampedPrice.toString());
    } else {
      // Touch is in the middle, move the closer thumb
      const distanceToMin = Math.abs(newPrice - priceRange[0]);
      const distanceToMax = Math.abs(newPrice - priceRange[1]);
      
      if (distanceToMin < distanceToMax) {
        const clampedPrice = Math.max(100, Math.min(newPrice, priceRange[1] - 100));
        setPriceRange([clampedPrice, priceRange[1]]);
        setMinPrice(clampedPrice.toString());
      } else {
        const clampedPrice = Math.max(priceRange[0] + 100, Math.min(newPrice, 5000));
        setPriceRange([priceRange[0], clampedPrice]);
        setMaxPrice(clampedPrice.toString());
      }
    }
  };

  const getPriceFromPosition = (position) => {
    const percentage = position / sliderWidth;
    return Math.round(100 + (percentage * (5000 - 100)));
  };

  const getPositionFromPrice = (price) => {
    const percentage = (price - 100) / (5000 - 100);
    return percentage * sliderWidth;
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      // Get the touch position relative to the slider
      const touchX = evt.nativeEvent.locationX;
      const minThumbPos = getPositionFromPrice(priceRange[0]);
      const maxThumbPos = getPositionFromPrice(priceRange[1]);
      
      
      // Check which thumb is closer to the touch point
      const distanceToMin = Math.abs(touchX - minThumbPos);
      const distanceToMax = Math.abs(touchX - maxThumbPos);
      
      if (distanceToMin < distanceToMax) {
        setDraggingThumb('min');
      } else {
        setDraggingThumb('max');
      }
    },
    onPanResponderMove: (evt, gestureState) => {
      if (!draggingThumb || !sliderWidth) return;
      
      // Get the touch position relative to the slider
      const touchX = evt.nativeEvent.locationX;
      const clampedTouchX = Math.max(0, Math.min(touchX, sliderWidth));
      const newPrice = getPriceFromPosition(clampedTouchX);
      
      
      if (draggingThumb === 'min') {
        const clampedPrice = Math.max(100, Math.min(newPrice, priceRange[1] - 100));
        setPriceRange([clampedPrice, priceRange[1]]);
        setMinPrice(clampedPrice.toString());
      } else {
        const clampedPrice = Math.max(priceRange[0] + 100, Math.min(newPrice, 5000));
        setPriceRange([priceRange[0], clampedPrice]);
        setMaxPrice(clampedPrice.toString());
      }
    },
    onPanResponderRelease: () => {
      setDraggingThumb(null);
    },
  });

  // Get options based on active tab and Redux data
  const getOptions = () => {
    // console.log(`🔍 [FilterDrawer] getOptions called for ${activeTab}, selectedFilters.category:`, selectedFilters.category);
    switch (activeTab) {
      case 'category':
        return categories.map(cat => ({
          id: cat._id || cat.id,
          name: cat.name || cat.categoryTitle || cat.title,
          displayName: cat.name || cat.categoryTitle || cat.title
        }));
      case 'subcategory':
        // Filter subcategories based on parent category if provided
        let filteredSubCategories = subCategories;
        if (parentCategoryId) {
          filteredSubCategories = subCategories.filter(subCat => 
            subCat.parentCat === parentCategoryId
          );
        } else {
          // If no parent category is set, show subcategories for selected categories
          const selectedCategories = selectedFilters.category || [];
          if (selectedCategories.length > 0) {
            filteredSubCategories = subCategories.filter(subCat => 
              selectedCategories.includes(subCat.parentCat)
            );
          }
        }
        // console.log(`🔍 [FilterDrawer] Filtered subcategories:`, filteredSubCategories.length);
        return filteredSubCategories.map(subCat => ({
          id: subCat._id || subCat.id,
          name: subCat.name || subCat.categoryTitle || subCat.title,
          displayName: subCat.name || subCat.categoryTitle || subCat.title
        }));
      case 'size':
        return sizeOptions.map(size => ({
          id: size,
          name: size,
          displayName: size
        }));
      case 'rating':
        return ratingOptions.map(rating => ({
          id: rating,
          name: rating,
          displayName: rating
        }));
      case 'color':
        return colorOptions;
      default:
        return [];
    }
  };

  const options = useMemo(() => getOptions(), [
    activeTab, 
    categories, 
    subCategories, 
    selectedFilters.category, 
    parentCategoryId,
    selectedFilters
  ]);

  // Helper function to check if an option is selected
  const isOptionSelected = (option) => {
    return selected.includes(option.id);
  };

  // Helper function to get display name for an option
  const getDisplayName = (option) => {
    return option.displayName || option.name || option.id;
  };

  const renderPriceSlider = () => {
    return (
      <View style={styles.priceContainer}>
        <View style={styles.priceHeader}>
          <TextTheme fontFamily='semiBold' fontSize='md' style={styles.priceTitle}>Price Range</TextTheme>
          
        </View>
        
        <View style={styles.priceInputContainer}>
          <View style={styles.priceInputWrapper}>
            <TextTheme fontFamily='regular' fontSize='sm' style={styles.priceLabel}>Min Price</TextTheme>
            <TextInput
              style={styles.priceInput}
              value={minPrice}
              onChangeText={handleMinPriceChange}
              keyboardType="numeric"
              placeholder="100"
              placeholderTextColor="#6C7278"
            />
          </View>
          
          <View style={styles.priceInputWrapper}>
            <TextTheme fontFamily='regular' fontSize='sm' style={styles.priceLabel}>Max Price</TextTheme>
            <TextInput
              style={styles.priceInput}
              value={maxPrice}
              onChangeText={handleMaxPriceChange}
              keyboardType="numeric"
              placeholder="5000"
              placeholderTextColor="#6C7278"
            />
          </View>
        </View>
        
        <View style={styles.priceRangeContainer}>
          <View 
            ref={sliderRef}
            style={styles.priceRangeBar}
            onLayout={(event) => {
              const layout = event.nativeEvent.layout;
              setSliderWidth(layout.width);
              setSliderLeft(layout.x);
            }}
            onTouchEnd={handleSliderPress}
            {...panResponder.panHandlers}
          >
            <View style={[styles.priceRangeFill, { 
              width: `${((priceRange[1] - priceRange[0]) / (5000 - 100)) * 100}%`, 
              left: `${((priceRange[0] - 100) / (5000 - 100)) * 100}%` 
            }]} />
            
            {/* Min Thumb */}
            <View style={[
              styles.sliderThumb, 
              { 
                left: getPositionFromPrice(priceRange[0]) - responsiveSize(10),
                backgroundColor: draggingThumb === 'min' ? '#0A9A94' : '#0BBCB5',
                transform: [{ scale: draggingThumb === 'min' ? 1.2 : 1 }]
              }
            ]} />
            
            {/* Max Thumb */}
            <View style={[
              styles.sliderThumb, 
              { 
                left: getPositionFromPrice(priceRange[1]) - responsiveSize(10),
                backgroundColor: draggingThumb === 'max' ? '#0A9A94' : '#0BBCB5',
                transform: [{ scale: draggingThumb === 'max' ? 1.2 : 1 }]
              }
            ]} />
          </View>
          <View style={styles.priceRangeLabels}>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.priceRangeLabel}>₹100</TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.priceRangeLabel}>₹5000</TextTheme>
          </View>
        </View>
      </View>
    );
  };

  const renderColorOptions = () => {
    return (
      <View style={styles.colorContainer}>
        <TextTheme fontFamily='semiBold' fontSize='md' style={styles.colorTitle}>Select Colors</TextTheme>
        <View style={styles.colorGrid}>
          {colorOptions.map((color, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.colorOption}
              onPress={() => handleToggle(color)}
              activeOpacity={0.7}
            >
              <View style={[styles.colorCircle, { backgroundColor: color.value }, isOptionSelected(color) && styles.colorCircleSelected]}>
                {isOptionSelected(color) && (
                  <View style={styles.colorCheckmark}>
                    <TextTheme fontFamily='bold' fontSize='xs' style={styles.checkmarkText}>✓</TextTheme>
                  </View>
                )}
              </View>
              <TextTheme fontFamily='regular' fontSize='xs' style={[styles.colorName, isOptionSelected(color) && styles.colorNameSelected]}>
                {getDisplayName(color)}
              </TextTheme>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose} />
      <View style={styles.drawer}>
        <View style={styles.handle} />
          <View style={styles.row}>
        <ScrollView style={styles.mainScroll}>
            {/* Tabs */}
            <View style={styles.tabList}>
              {filterTabs.map(tab => (
                <TouchableOpacity
                  key={tab.key}
                  style={[styles.tabItem, activeTab === tab.key && styles.tabItemActive]}
                  onPress={() => handleTabChange(tab.key)}
                >
                  <TextTheme fontFamily='semiBold' fontSize='sm' style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>{tab.label}</TextTheme>
                </TouchableOpacity>
              ))}
            </View>
            </ScrollView>
            {/* Options */}
            <ScrollView style={styles.optionsPanel} contentContainerStyle={{paddingBottom: responsiveSize(80)}}>
              {activeTab === 'price' ? (
                renderPriceSlider()
              ) : activeTab === 'color' ? (
                renderColorOptions()
              ) : (
                <>
                  {/* Loading state */}
                  {(activeTab === 'category' && loading) || (activeTab === 'subcategory' && subCategoriesLoading) ? (
                    <View style={styles.loadingContainer}>
                      <TextTheme fontFamily='regular' fontSize='sm' style={styles.loadingText}>Loading...</TextTheme>
                    </View>
                  ) : (activeTab === 'category' && error) || (activeTab === 'subcategory' && subCategoriesError) ? (
                    <View style={styles.errorContainer}>
                      <TextTheme fontFamily='regular' fontSize='sm' style={styles.errorText}>
                        Error loading {activeTab}. Please try again.
                      </TextTheme>
                    </View>
                  ) : options.length > 0 ? (
                    options.map((option, idx) => (
                      <TouchableOpacity
                        key={idx}
                        style={styles.optionRow}
                        onPress={() => handleToggle(option)}
                        activeOpacity={0.7}
                      >
                        {isOptionSelected(option) ? <CheckboxIcon width={responsiveSize(16)} height={responsiveSize(16)} />:<View style={[styles.checkbox, isOptionSelected(option) && styles.checkboxChecked]}>
                        </View>}
                        
                        <TextTheme fontFamily='regular' fontSize='sm' style={[styles.optionText, isOptionSelected(option) && styles.optionTextBold]}>{getDisplayName(option)}</TextTheme>
                      </TouchableOpacity>
                    ))
                  ) : activeTab === 'subcategory' && !parentCategoryId && (!selectedFilters.category || selectedFilters.category.length === 0) ? (
                    <View style={styles.emptyContainer}>
                      <TextTheme fontFamily='regular' fontSize='sm' style={styles.emptyText}>
                        Please select a category first to see subcategories
                      </TextTheme>
                    </View>
                  ) : (
                    <View style={styles.emptyContainer}>
                      <TextTheme fontFamily='regular' fontSize='sm' style={styles.emptyText}>
                        {activeTab === 'subcategory' && (parentCategoryId || (selectedFilters.category && selectedFilters.category.length > 0)) 
                          ? 'No subcategories available for selected category' 
                          : `No ${activeTab} found`}
                      </TextTheme>
                    </View>
                  )}
                </>
              )}
            </ScrollView>
          </View>
       
        <View style={styles.actionRow}>
    
    <TouchableOpacity onPress={handleClear} style={{width: '45%',height:'100%',backgroundColor: '#F6F6F6', }}>
            <TextTheme fontFamily='regular' fontSize='sm' style={styles.clearText}>Clear All</TextTheme>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleApply}>
            <TextTheme fontFamily='semiBold' fontSize='sm' style={styles.applyText}>Apply</TextTheme>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)', // Use a consistent overlay for all devices
  },
  drawer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0, // Always starts at the very bottom, touching the bottom bar
    height: Math.max(height * 0.6, Math.min(height * 0.7, height * 0.9)), // Responsive height
    backgroundColor: '#fff',
    borderTopLeftRadius: responsiveSize(18),
    borderTopRightRadius: responsiveSize(18),
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingTop: responsiveSize(12),
  },
  mainScroll: {
    flex: 1,
    height: '100%',
    width: '90%',
    backgroundColor: '#F6F6F6'
  },
  handle: {
    width: responsiveSize(36),
    height: responsiveSize(6.4),
    borderRadius: responsiveSize(100),
    backgroundColor: '#171717',
    alignSelf: 'center',
    marginBottom: responsiveSize(18),
  },
  row: {
    flexDirection: 'row',
    flex: 1,
  },
  tabList: {
    width: '100%',
    backgroundColor: '#F6F6F6',
    paddingRight: 0,
    height: '100%',
  },
  tabItem: {
    paddingVertical: responsiveSize(14),
    paddingHorizontal: responsiveSize(22),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'transparent',
  },
  tabItemActive: {
    backgroundColor: '#fff',
    borderLeftColor: '#0BBCB5',
  },
  tabText: {
    color: '#222',
  },
  tabTextActive: {
    color: '#0BBCB5',
  },
  optionsPanel: {
    flex: 1,
    paddingHorizontal: responsiveSize(18),
    paddingTop: responsiveSize(2),
    backgroundColor: '#fff',
    borderTopRightRadius: responsiveSize(18),
    borderBottomRightRadius: responsiveSize(18),
    height: '100%',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveSize(14),
    backgroundColor: 'transparent',
  },
  checkbox: {
    width: responsiveSize(16),
    height: responsiveSize(16),
    borderRadius: responsiveSize(4),
    borderWidth: responsiveSize(1),
    borderColor: '#6C7278',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    borderColor: '#0BBCB5',
    backgroundColor: '#fff',
  },
  optionText: {
    color: '#6C7278',
    lineHeight: responsiveSize(16),
    marginLeft: responsiveSize(14)
  },
  optionTextBold: {
    color: '#171717',
  },
  priceContainer: {
    paddingVertical: responsiveSize(20),
    paddingHorizontal: responsiveSize(10),
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsiveSize(20),
  },
  priceTitle: {
    color: '#171717',
  },
  priceInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveSize(20),
  },
  priceInputWrapper: {
    width: '48%',
  },
  priceLabel: {
    color: '#6C7278',
    marginBottom: responsiveSize(8),
  },
  priceInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: responsiveSize(8),
    paddingHorizontal: responsiveSize(12),
    paddingVertical: responsiveSize(10),
    fontSize: responsiveSize(14),
    color: '#171717',
    backgroundColor: '#F8F8F8',
  },
  priceRangeContainer: {
    marginTop: responsiveSize(10),
  },
  priceRangeBar: {
    height: responsiveSize(6),
    backgroundColor: '#E0E0E0',
    borderRadius: responsiveSize(3),
    position: 'relative',
    marginBottom: responsiveSize(8),
    justifyContent: 'center',
  },
  priceRangeFill: {
    position: 'absolute',
    height: '100%',
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(2),
  },
  priceRangeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceRangeLabel: {
    color: '#6C7278',
  },
  sliderThumb: {
    width: responsiveSize(24),
    height: responsiveSize(24),
    borderRadius: responsiveSize(12),
    position: 'absolute',
    top: -responsiveSize(9),
    backgroundColor: '#0BBCB5',
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(4),
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: responsiveSize(45),
  },
  clearText: {
    color: '#000',
    fontWeight:500,
    paddingLeft: 15,
    paddingTop: 10
  },
  applyText: {
    color: '#0BBCB5',
    paddingRight: 15,
    paddingTop: 10
  },
  colorContainer: {
    paddingVertical: responsiveSize(20),
    paddingHorizontal: responsiveSize(10),
  },
  colorTitle: {
    color: '#171717',
    marginBottom: responsiveSize(20),
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  colorOption: {
    width: responsiveSize(60),
    alignItems: 'center',
    marginBottom: responsiveSize(15),
  },
  colorCircle: {
    width: responsiveSize(40),
    height: responsiveSize(40),
    borderRadius: responsiveSize(20),
    borderWidth: 2,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsiveSize(5),
  },
  colorCircleSelected: {
    borderColor: '#0BBCB5',
    borderWidth: 3,
  },
  colorCheckmark: {
    width: responsiveSize(16),
    height: responsiveSize(16),
    borderRadius: responsiveSize(8),
    backgroundColor: '#0BBCB5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: responsiveSize(10),
  },
  colorName: {
    color: '#6C7278',
    textAlign: 'center',
    fontSize: responsiveSize(11),
  },
  colorNameSelected: {
    color: '#0BBCB5',
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: responsiveSize(40),
  },
  loadingText: {
    color: '#6C7278',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: responsiveSize(40),
  },
  emptyText: {
    color: '#6C7278',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: responsiveSize(40),
  },
  errorText: {
    color: '#FF6B6B',
    textAlign: 'center',
  },
});

export default FilterDrawer;
