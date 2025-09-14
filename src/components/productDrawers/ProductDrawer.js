import React, { useState } from 'react';
import { View,  StyleSheet, TouchableOpacity, Modal, Pressable, Dimensions } from 'react-native';
import CheckboxIcon from '../../assets/icons/checkbox.svg';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;
import { Text as TextTheme } from '../Theme';

const productOptions = [
  { label: 'Rental Product', value: 'rental' },
  { label: 'Buying Product', value: 'buying' },
];

const ProductDrawer = ({ visible, onClose, selectedProducts = [], onSelect, onClear, onApply }) => {
  const [selected, setSelected] = useState(selectedProducts);

  const handleToggle = (value) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    );
  };

  const handleClear = () => {
    setSelected([]);
    if (onClear) onClear();
  };

  const handleApply = () => {
    if (onApply) onApply(selected);
    if (onSelect) onSelect(selected);
    onClose && onClose();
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
        {productOptions.map((option, idx) => (
          <View key={option.value}>
            <TouchableOpacity
              style={styles.optionRow}
              onPress={() => handleToggle(option.value)}
              activeOpacity={0.7}
            >
                {selected.includes(option.value)? <CheckboxIcon width={responsiveSize(18)} height={responsiveSize(18)} /> : <View style={[styles.checkbox, selected.includes(option.value) && styles.checkboxChecked]}>
                </View>}
              
              <TextTheme fontFamily='semiBold' fontSize='sm' style={[styles.optionText]}>{option.label}</TextTheme>
            </TouchableOpacity>
            {idx !== productOptions.length && <View style={styles.divider} />}
          </View>
        ))}
        <View style={styles.actionRow}>
          <TouchableOpacity onPress={handleClear}>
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
    bottom: responsiveSize(56), // Sits just above the bottom bar (adjust if your bottom bar height is different)
    backgroundColor: '#fff',
    borderTopLeftRadius: responsiveSize(18),
    borderTopRightRadius: responsiveSize(18),
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingHorizontal: responsiveSize(24),
    paddingTop: responsiveSize(12),
    paddingBottom: responsiveSize(18),
  },
  handle: {
    width: responsiveSize(36),
    height: responsiveSize(2.4),
    borderRadius: responsiveSize(100),
    backgroundColor: '#171717',
    alignSelf: 'center',
    marginBottom: responsiveSize(18),
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveSize(14),
    backgroundColor: 'transparent',
  },
  checkbox: {
    width: responsiveSize(18),
    height: responsiveSize(18),
    borderRadius: responsiveSize(4),
    borderWidth: responsiveSize(1),
    borderColor: '#6C7278',
    // marginRight: responsiveSize(14),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    borderColor: '#6C7278',
    backgroundColor: '#fff',
  },
  checkboxTick: {
    width: responsiveSize(12),
    height: responsiveSize(12),
    borderRadius: responsiveSize(2),
    backgroundColor: '#0BBCB5',
  },
  optionText: {
    color: '#171717',
    lineHeight: responsiveSize(16),
    marginLeft: responsiveSize(14)
  },
  optionTextBold: {
    color: '#171717',
  },
  divider: {
    height: responsiveSize(1),
    backgroundColor: '#eee',
    marginLeft: 0,
    marginRight: 0,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: responsiveSize(18),
    paddingHorizontal: responsiveSize(4),
  },
  clearText: {
    color: '#000',
    fontSize: responsiveSize(16),
    fontWeight: '400',
  },
  applyText: {
    color: '#0BBCB5',
  },
});

export default ProductDrawer;