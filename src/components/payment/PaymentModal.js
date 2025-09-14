import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Modal, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import {Text as TextTheme} from '../../components/Theme'
import UpiIcon from '../../assets/icons/upi.svg'
import PhonePeIcon from '../../assets/icons/phonepe.svg'

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const PaymentModal = ({ visible, onClose, amount = 812 }) => {
  const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  const [upiExpanded, setUpiExpanded] = useState(true);
  const [selectedUpi, setSelectedUpi] = useState('PhonePe');
  const navigation = useNavigation();

  const renderRadioCircle = (selected) => (
    <View style={styles.radioCircle(selected)}>
      {selected && <View style={styles.radioCircleInner} />}
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose} />
      <View style={styles.modalContainer}>
        <View style={styles.dragIndicator} />

        <View style={styles.topRow}>
          <View />
          <TouchableOpacity onPress={()=>navigation.navigate('payment', { amount: numericAmount })}>
            <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.moreOption}>More Option</TextTheme>
          </TouchableOpacity>
        </View>

        <View style={styles.amountContainer}>
          <TouchableOpacity style={styles.amountRow}>
            <View style={styles.amountLabelContainer}>
              <TextTheme fontFamily="medium" fontSize="sm" style={styles.amountLabel}>Total Amount</TextTheme>
              <Icon name="chevron-down-outline" size={responsiveSize(17)} color="#000" />
            </View>
            <View style={styles.amountValueContainer}>
              <TextTheme fontFamily="medium" fontSize="sm" style={styles.amountValue}>{`₹${numericAmount}.00`}</TextTheme>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.upiContainer}>
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() => setUpiExpanded((v) => !v)}
            >
              <View style={styles.sectionHeaderLeft}>
                <UpiIcon width={responsiveSize(20)} height={responsiveSize(20)} />
                <TextTheme fontFamily="medium" fontSize="xs" style={styles.sectionTitle}>UPI</TextTheme>
              </View>
              <Icon
                name={upiExpanded ? 'chevron-up-outline' : 'chevron-down-outline'}
                size={responsiveSize(18)}
                color="#222"
                style={styles.sectionHeaderIcon}
              />
            </TouchableOpacity>

            <View style={styles.divider} />
            {upiExpanded && (
              <View style={styles.upiOptions}>
                <TouchableOpacity
                  style={styles.upiOption}
                  onPress={() => setSelectedUpi('PhonePe')}
                >
                  {renderRadioCircle(selectedUpi === 'PhonePe')}
                  <TextTheme fontFamily='medium' style={styles.upiLabel}>PhonePe</TextTheme>
                </TouchableOpacity>
                {selectedUpi === 'PhonePe' && (
                  <TouchableOpacity style={styles.payBtn}>
                    <TextTheme fontFamily='semiBold' fontSize='sm' style={styles.payBtnText}>{`Pay ₹${numericAmount}.00`}</TextTheme>
                  </TouchableOpacity>
                )}

                <View style={styles.divider} />

                <TouchableOpacity
                  style={styles.addUpiRow}
                  onPress={() => setSelectedUpi('AddNew')}
                >
                  <View style={styles.addUpiLeft}>
                    {renderRadioCircle(selectedUpi === 'AddNew')}
                    <TextTheme fontFamily='medium' style={styles.addUpiText}>Add new UPI ID</TextTheme>
                  </View>
                  <PhonePeIcon width={responsiveSize(20)} height={responsiveSize(20)} />
                </TouchableOpacity>
                {selectedUpi === 'AddNew' && (
                  <TouchableOpacity style={styles.payBtn}>
                    <TextTheme fontFamily='semiBold' fontSize='sm' style={styles.payBtnText}>{`Pay ₹${numericAmount}.00`}</TextTheme>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  modalContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: responsiveSize(22),
    borderTopRightRadius: responsiveSize(22),
    paddingHorizontal: responsiveSize(18),
    paddingTop: responsiveSize(10),
    paddingBottom: responsiveSize(24),
    minHeight: responsiveSize(350),
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: responsiveSize(8),
    elevation: 8,
  },
  dragIndicator: {
    width: responsiveSize(36),
    height: responsiveSize(3),
    borderRadius: responsiveSize(3),
    backgroundColor: '#171717',
    alignSelf: 'center',
    marginBottom: responsiveSize(5),
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsiveSize(8),
  },
  moreOption: {
    color: '#000',
    textDecorationLine: 'underline'
  },
  amountContainer: {
    paddingVertical: responsiveSize(8),
    paddingHorizontal: responsiveSize(10),
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveSize(10),
    marginBottom: responsiveSize(5),
  },
  amountRow: {
    backgroundColor: '#0BBCB51A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: responsiveSize(47),
    borderRadius: responsiveSize(10),
    paddingHorizontal: responsiveSize(10),
  },
  amountLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(3),
  },
  amountValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(4),
  },
  amountLabel: {
    color: '#222',
  },
  amountValue: {
    color: '#0BBCB5',
  },
  upiContainer: {
    paddingVertical: responsiveSize(8),
    paddingHorizontal: responsiveSize(10),
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveSize(10),
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(6),
    margin: responsiveSize(10),
    height: responsiveSize(45),
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(4),
  },
  sectionHeaderIcon: {
    marginLeft: 'auto',
  },
  sectionTitle: {
    color: '#000',
  },
  divider: {
    width: '100%',
    height: responsiveSize(1),
    backgroundColor: '#D4D4D4',
  },
  upiOptions: {
    paddingVertical: responsiveSize(5),
  },
  upiOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(8),
    height: responsiveSize(45),
    marginLeft: responsiveSize(10),
  },
  upiLabel: {
    color: '#6C7278',
    fontSize: responsiveSize(11),
  },
  radioCircle: (selected) => ({
    width: responsiveSize(18),
    height: responsiveSize(18),
    borderRadius: responsiveSize(9),
    borderWidth: responsiveSize(2),
    borderColor: selected ? '#0BBCB5' : '#bbb',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginRight: responsiveSize(4),
  }),
  radioCircleInner: {
    width: responsiveSize(8),
    height: responsiveSize(8),
    borderRadius: responsiveSize(4),
    backgroundColor: '#0BBCB5',
  },
  addUpiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: responsiveSize(10),
    marginVertical: responsiveSize(10),
  },
  addUpiLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(4),
  },
  addUpiText: {
    color: '#888',
    fontSize: responsiveSize(11),
  },
  payBtn: {
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(8),
    marginVertical: responsiveSize(7),
    alignItems: 'center',
    height: responsiveSize(35),
    justifyContent: 'center',
    marginHorizontal: responsiveSize(20),
  },
  payBtnText: {
    color: '#fff',
  },
});

export default PaymentModal;
