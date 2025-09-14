import React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, TextInput, Dimensions, Platform, Clipboard, Share } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Text as TextTheme } from '../Theme';
import Toast from 'react-native-toast-message';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => {
  const scale = width / 375;
  return size * scale;
};

const SHARE_LINK = 'https://play.google.com/store/apps/d...';

const socialIcons = [
  { name: 'facebook', iconSet: FontAwesome, color: '#1877F3', onPress: () => shareToSocial('facebook') },
  { name: 'whatsapp', iconSet: FontAwesome, color: '#25D366', onPress: () => shareToSocial('whatsapp') },
  { name: 'instagram', iconSet: FontAwesome, color: '#E1306C', onPress: () => shareToSocial('instagram') },
  { name: 'send', iconSet: Icon, color: '#229ED9', onPress: () => shareToSocial('telegram') }, // Telegram
  { name: 'message', iconSet: Icon, color: '#007AFF', onPress: () => shareToSocial('message') }, // Messages
];

const ShareModal = ({ visible, onClose }) => {
  const handleCopy = async () => {
    try {
      await Clipboard.setString(SHARE_LINK);
      Toast.show({ type: 'success', text1: 'Link copied to clipboard!' });
    } catch (error) {
      //console.error('Failed to copy link:', error);
    }
  };

  const shareToSocial = async (platform) => {
    try {
      await Share.share({
        message: `Check out this app: ${SHARE_LINK}`,
        url: SHARE_LINK,
      });
    } catch (error) {
      //console.error('Error sharing:', error);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.overlayBg} activeOpacity={1} onPress={onClose} />
        <View style={styles.drawer}>
          {/* Header */}
          <View style={styles.headerRow}>
            <TextTheme fontFamily="semiBold" fontSize="md" style={styles.headerTitle}>Share</TextTheme>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Icon name="close" size={responsiveSize(18)} color="#222" />
            </TouchableOpacity>
          </View>
          {/* Share via */}

          <View style={{ paddingHorizontal: responsiveSize(20) }}>
            <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.shareVia}>Share this link via</TextTheme>
            <View style={styles.socialRow}>
              {socialIcons.map((item, idx) => {
                const IconSet = item.iconSet;
                return (
                  <TouchableOpacity
                    key={idx}
                    style={styles.socialBtn}
                    onPress={item.onPress}
                  >
                    <IconSet name={item.name} size={responsiveSize(24)} color={item.color} />
                  </TouchableOpacity>
                );
              })}
            </View>
            {/* Or copy link */}
            <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.copyLabel}>Or copy link</TextTheme>
            <View style={styles.copyRow}>
              <TextInput
                style={[styles.copyInput, { fontFamily: 'Poppins-Medium', fontSize: 12 }]}
                value={SHARE_LINK}
                editable={false}
                selectTextOnFocus
              />
              <TouchableOpacity style={styles.copyBtn} onPress={handleCopy}>
                <Icon name="content-copy" size={responsiveSize(22)} color="#222" />
                <TextTheme fontFamily="medium" fontSize="xxs" style={styles.copyBtnText}>Copy Link</TextTheme>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.32)',
  },
  overlayBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.32)',
  },
  drawer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: responsiveSize(18),
    borderTopRightRadius: responsiveSize(18),
    // paddingHorizontal: responsiveSize(20),
    paddingTop: responsiveSize(10),
    paddingBottom: Platform.OS === 'ios' ? responsiveSize(32) : responsiveSize(18),
    minHeight: responsiveSize(260),
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginBottom: responsiveSize(8),
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingHorizontal: responsiveSize(20),

  },
  headerTitle: {
    color: '#000000',
    marginBottom: 5,
  },
  closeBtn: {
    padding: responsiveSize(4),
    marginBottom: 8,
  },
  shareVia: {
    color: '#222',
    marginBottom: responsiveSize(10),
    marginTop: responsiveSize(8),
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(18),
    gap: responsiveSize(12),
  },
  socialBtn: {
    width: responsiveSize(44),
    height: responsiveSize(44),
    borderRadius: responsiveSize(22),
    backgroundColor: '#fff',
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveSize(8),
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  copyLabel: {

    color: '#222',
    marginBottom: responsiveSize(8),
  },
  copyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: responsiveSize(10),
    paddingHorizontal: responsiveSize(8),
    paddingVertical: responsiveSize(4),
  },
  copyInput: {
    flex: 1,

    color: '#222',
    backgroundColor: 'transparent',
    borderWidth: 0,
    paddingVertical: responsiveSize(8),
    fontFamily: 'Medium', // Add this line
    fontSize: 14,
  },
  copyBtn: {
    // flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(6),
    paddingVertical: responsiveSize(4),
    borderRadius: responsiveSize(8),
    // backgroundColor: '#fff',
    marginLeft: responsiveSize(4),
    // elevation: 1,
  },
  copyBtnText: {
    color: '#000000',
    marginLeft: responsiveSize(4),
  },
});

export default ShareModal;
