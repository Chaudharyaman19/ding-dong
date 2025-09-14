import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Modal, Pressable, Dimensions } from 'react-native';
import { Text as TextTheme } from '../../components/Theme';
import NewIcon from '../../assets/icons/newarrival.svg';
import ArrowUpIcon from '../../assets/icons/pricehigh.svg';
import ArrowDownIcon from '../../assets/icons/pricelow.svg';
import StarIcon from '../../assets/icons/toprated.svg';
import DiscountIcon from '../../assets/icons/discounticon.svg';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const sortOptions = [
  { label: 'New Arrival', icon: NewIcon },
  { label: 'Price: Low To High', icon: ArrowUpIcon },
  { label: 'Price: High To Low', icon: ArrowDownIcon },
  { label: 'Top Rated', icon: StarIcon },
  { label: 'Highest Discount', icon: DiscountIcon },
];

const SortDrawer = ({ visible, onClose, selected, onSelect }) => {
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
        {/* <TextTheme style={styles.title}>Sort</TextTheme> */}
        {sortOptions.map((option, idx) => (
          <TouchableOpacity
            key={option.label}
            style={styles.optionRow}
            onPress={() => onSelect(option.label)}
            activeOpacity={0.7}
          >
            <option.icon height={responsiveSize(16)} width={responsiveSize(16)}/>
            <TextTheme fontFamily='semiBold' fontSize='sm' style={styles.optionText}>{option.label}</TextTheme>
            {selected === option.label && <TextTheme fontFamily='semibold' fontSize='md' style={styles.selectedIcon}>✓</TextTheme>}
          </TouchableOpacity>
        ))}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)',
    // Removed marginBottom for consistency
  },
  drawer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: responsiveSize(56), // Sits just above the bottom bar
    backgroundColor: '#fff',
    borderTopLeftRadius: responsiveSize(18),
    borderTopRightRadius: responsiveSize(18),
    paddingTop: responsiveSize(12),
  },
  handle: {
    width: responsiveSize(36),
    height: responsiveSize(2.4),
    borderRadius: responsiveSize(100),
    backgroundColor: '#171717',
    alignSelf: 'center',
    marginBottom: responsiveSize(12),
  },
  title: {
    fontSize: responsiveSize(16),
    fontWeight: 'bold',
    color: '#222',
    marginBottom: responsiveSize(10),
    textAlign: 'left',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveSize(14),
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
    gap: responsiveSize(12),
    paddingHorizontal: responsiveSize(18)
  },
  optionIcon: {
    width: responsiveSize(22),
    height: responsiveSize(22),
    marginRight: responsiveSize(16),
    resizeMode: 'contain',
  },
  optionText: {
    color: '#6C7278',
    flex: 1,
    lineHeight: responsiveSize(18)
  },
  selectedIcon: {
    fontSize: responsiveSize(18),
    color: '#0BBCB5',
    fontWeight: 'bold',
  },
});

export default SortDrawer;

// ---
// For Age, Gender, and Filter drawers:
//
// 1. Create similar components (AgeDrawer, GenderDrawer, FilterDrawer) with Modal, handle, title, and options.
// 2. Use a list of options (e.g., age ranges, gender types, filter categories) and selection logic.
// 3. Style them with the same drawer style for consistency.
// 4. For FilterDrawer, you can add checkboxes, multi-select, or custom filter UI as needed.
// 5. Use the same overlay and close logic as in SortDrawer.
