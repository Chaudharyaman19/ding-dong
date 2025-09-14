import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import {Text as TextTheme} from '../Theme';

const ageRanges = [
  '0 - 2 Y',
  '2 - 4 Y',
  '4 - 6 Y',
  '6 - 8 Y',
  '8 - 10 Y',
  '10 - 12 Y',
  '12 - 14 Y',
];

const {width, height} = Dimensions.get('window');
const responsiveSize = size => (width / 375) * size;

// Enhanced responsive calculations for better cross-device compatibility
const getResponsiveValues = () => {
  const screenWidth = width;
  const screenHeight = height;

  // Calculate safe area for different devices
  const statusBarHeight =
    Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0;
  const bottomSafeArea = Platform.OS === 'ios' ? 34 : 0;

  // Calculate button layout
  const horizontalPadding = responsiveSize(24);
  const gapBetweenButtons = responsiveSize(12);
  const totalGaps = 2; // For 3 columns
  const buttonWidth =
    (screenWidth - horizontalPadding * 2 - gapBetweenButtons * totalGaps) / 3;

  // Calculate drawer height based on content
  const handleHeight = responsiveSize(12);
  const gridHeight =
    Math.ceil(ageRanges.length / 3) * (responsiveSize(30) + gapBetweenButtons);
  const actionRowHeight = responsiveSize(50);
  const totalPadding = responsiveSize(32) + responsiveSize(20);
  const drawerHeight =
    handleHeight + gridHeight + actionRowHeight + totalPadding;

  return {
    horizontalPadding,
    gapBetweenButtons,
    buttonWidth,
    drawerHeight,
    bottomSafeArea,
    statusBarHeight,
  };
};

const AgeDrawer = ({
  visible,
  onClose,
  selectedAges = [],
  onSelect,
  onClear,
  onApply,
}) => {
  const [selected, setSelected] = useState(selectedAges);
  const [responsiveValues, setResponsiveValues] = useState(
    getResponsiveValues(),
  );

  // Update responsive values when screen dimensions change
  useEffect(() => {
    const updateResponsiveValues = () => {
      setResponsiveValues(getResponsiveValues());
    };

    const subscription = Dimensions.addEventListener(
      'change',
      updateResponsiveValues,
    );
    return () => subscription?.remove();
  }, []);

  // Update selected state when selectedAges prop changes
  useEffect(() => {
    setSelected(selectedAges);
  }, [selectedAges]);

  const handleToggle = age => {
    setSelected(prev =>
      prev.includes(age) ? prev.filter(a => a !== age) : [...prev, age],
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

  const handleBackdropPress = () => {
    // Only close if backdrop is pressed, not the drawer content
    onClose && onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent={true}>
      <Pressable style={styles.overlay} onPress={handleBackdropPress} />
      <View
        style={[
          styles.drawer,
          {
            bottom: responsiveValues.bottomSafeArea,
            paddingHorizontal: responsiveValues.horizontalPadding,
            minHeight: responsiveValues.drawerHeight,
          },
        ]}>
        <View style={styles.handle} />

        <View
          style={[
            styles.grid,
            {
              marginBottom: responsiveSize(24),
            },
          ]}>
          {ageRanges.map((age, idx) => (
            <TouchableOpacity
              key={idx}
              style={[
                styles.ageBtn,
                selected.includes(age) && styles.ageBtnSelected,
                {
                  width: responsiveValues.buttonWidth,
                  height: responsiveSize(30),
                  marginBottom: responsiveValues.gapBetweenButtons,
                },
              ]}
              onPress={() => handleToggle(age)}
              activeOpacity={0.7}>
              <TextTheme
                fontFamily="semiBold"
                fontSize="sm"
                style={[
                  styles.ageBtnText,
                  selected.includes(age) && styles.ageBtnTextSelected,
                ]}>
                {age}{' '}
              </TextTheme>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleClear}
            activeOpacity={0.7}>
            <TextTheme
              fontFamily="regular"
              fontSize="sm"
              style={styles.clearText}>
              Clear All
            </TextTheme>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.applyButton]}
            onPress={handleApply}
            activeOpacity={0.7}>
            <TextTheme
              fontFamily="semiBold"
              fontSize="sm"
              style={styles.applyText}>
              Apply
            </TextTheme>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)',
    justifyContent: 'flex-end',
  },
  drawer: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: responsiveSize(18),
    borderTopRightRadius: responsiveSize(18),
    paddingTop: responsiveSize(12),
    paddingBottom: responsiveSize(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  handle: {
    width: responsiveSize(36),
    height: responsiveSize(2.4),
    borderRadius: responsiveSize(100),
    backgroundColor: '#171717',
    alignSelf: 'center',
    marginBottom: responsiveSize(18),
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  ageBtn: {
    borderRadius: responsiveSize(4),
    borderWidth: responsiveSize(1),
    borderColor: '#E0E0E0',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ageBtnSelected: {
    borderColor: '#6C7278',
    backgroundColor: '#E6FAF9',
  },
  ageBtnText: {
    color: '#6C7278',
    lineHeight: responsiveSize(15),
    textAlign: 'center',
  },
  ageBtnTextSelected: {
    color: '#6C7278',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(4),
    paddingTop: responsiveSize(8),
  },
  actionButton: {
    paddingVertical: responsiveSize(8),
    paddingHorizontal: responsiveSize(16),
    borderRadius: responsiveSize(6),
  },
  applyButton: {
    backgroundColor: '#0BBCB5',
  },
  clearText: {
    color: '#000',
  },
  applyText: {
    color: '#fff',
  },
});

export default AgeDrawer;
