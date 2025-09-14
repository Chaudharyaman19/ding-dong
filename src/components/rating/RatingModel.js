import React, { useState } from 'react';
import { View,  StyleSheet, Modal, TouchableOpacity, TextInput, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text as TextTheme } from '../Theme';
import Logo from '../../assets/icons/home4.svg';

const RatingModel = ({ visible, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  const handleStarPress = (val) => setRating(val);

  const handleSubmit = () => {
    if (onSubmit) onSubmit({ rating, review });
    setRating(0);
    setReview('');
    onClose && onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalBoxWrap}>
          {/* Circular logo on top */}
          <View style={styles.logoCircleWrap}>
            <View style={{marginBottom:15}}>
            <Logo height={50} width={50}/>
            </View>
          </View>
          <View style={styles.modalBox}>
            {/* Close icon */}
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Icon name="close" size={16} color="#000000" />
            </TouchableOpacity>
            <TextTheme fontFamily="semiBold" fontSize="xsm" style={styles.title}>Rate Our Service</TextTheme>
            <TextTheme fontFamily="regular" fontSize="xxs" style={styles.subtitle}>Your feedback helps us improve!</TextTheme>
            <View style={styles.starsRow}>
              {[1,2,3,4,5].map(i => (
                <TouchableOpacity key={i} onPress={() => handleStarPress(i)}>
                  <Icon name={i <= rating ? 'star' : 'star-border'} size={29} color={i <= rating ? '#ECA61B' : '#ECA61B'} style={{marginHorizontal:2}} />
                </TouchableOpacity>
              ))}
            </View>
            {/* <TextInput
              style={styles.input}
              placeholder="Write your review..."
              value={review}
              onChangeText={setReview}
              multiline
              numberOfLines={3}
            /> */}
            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
              <TextTheme fontFamily="semiBold" fontSize="xsm" style={styles.submitText}>SUBMIT</TextTheme>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBoxWrap: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '85%',
  },
  logoCircleWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: -40,
    zIndex: 2,
    // shadowColor: '#000',
    // shadowOpacity: 0.12,
    // shadowRadius: 8,
    // shadowOffset: { width: 0, height: 2 },
    // elevation: 8,
    borderWidth: 4,
    borderColor: '#fff',
  },
  logoImg: {
    width: 68,
    height: 60,
    borderRadius: 8,
    resizeMode: 'contain',
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    elevation: 8,
    marginTop: 0,
    paddingTop: 48,
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    zIndex: 10,
    padding: 4,
  },
  title: {
    color: '#000000',
    marginBottom: 4,
    // marginTop: 5,
    textAlign: 'center',
  },
  subtitle: {
    color: '#6C7278',
    marginBottom: 16,
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#222',
    backgroundColor: '#fff',
    width: '100%',
    minHeight: 60,
    marginBottom: 18,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#0BBCB5',
    borderRadius: 8,
    // paddingVertical: 12,
    alignItems: 'center',
    width: '100%',
    height: 33,
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
  },
});

export default RatingModel;
